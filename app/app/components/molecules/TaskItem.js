"use client";

import Link from "next/link";
import { Checkbox } from "../atoms";

export default function TaskItem({
	id,
	type,
	title,
	link,
	difficulty,
	est_time,
	rationale,
	completed,
	onToggle,
}) {
	// Type badge colors
	const typeBadgeColors = {
		ds_algo: "bg-purple-100 text-purple-800",
		behavioral: "bg-green-100 text-green-800",
		system_design: "bg-orange-100 text-orange-800",
		reading: "bg-blue-100 text-blue-800",
		mock_interview: "bg-pink-100 text-pink-800",
		review: "bg-yellow-100 text-yellow-800",
	};

	// Difficulty badge colors
	const difficultyColors = {
		easy: "bg-green-100 text-green-700",
		medium: "bg-yellow-100 text-yellow-700",
		hard: "bg-red-100 text-red-700",
	};

	// Type display names
	const typeNames = {
		ds_algo: "DS&A",
		behavioral: "Behavioral",
		system_design: "System Design",
		reading: "Reading",
		mock_interview: "Mock Interview",
		review: "Review",
	};

	return (
		<li className="flex gap-3 rounded-lg border border-gray-200 bg-white p-4">
			<aside className="flex items-start pt-1" aria-label="Task completion">
				<Checkbox
					name={title}
					id={id}
					checked={completed}
					onChange={() => onToggle?.(id)}
					label={`Mark ${title} as ${completed ? "incomplete" : "complete"}`}
					className="h-5 w-5 cursor-pointer rounded border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
					variant="task"
				/>
			</aside>

			<section className="flex flex-1 flex-col gap-2">
				<dl
					className="flex flex-wrap items-center gap-2"
					aria-label="Task metadata"
				>
					<dt className="sr-only">Task type</dt>
					<dd>
						<span
							className={`rounded-full px-2 py-1 text-xs font-medium ${typeBadgeColors[type]}`}
						>
							{typeNames[type]}
						</span>
					</dd>
					<dt className="sr-only">Difficulty</dt>
					<dd>
						<span
							className={`rounded-full px-2 py-1 text-xs font-medium ${difficultyColors[difficulty]}`}
						>
							{difficulty}
						</span>
					</dd>
					<dt className="sr-only">Estimated time</dt>
					<dd className="text-xs text-gray-600">{est_time} min</dd>
				</dl>

				<h3>
					{link ? (
						<Link
							href={link}
							target="_blank"
							rel="noopener noreferrer"
							className="text-lg font-medium text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500"
						>
							{title}
						</Link>
					) : (
						<span className="text-lg font-medium text-gray-900">{title}</span>
					)}
				</h3>

				<p className="text-sm text-gray-600">{rationale}</p>
			</section>
		</li>
	);
}
