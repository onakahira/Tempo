"use client";

import { useState } from "react";
import TaskItem from "../molecules/TaskItem";

export default function DayCard({ day, theme, items, onTaskToggle }) {
	const [isExpanded, setIsExpanded] = useState(false);

	// Calculate completion stats
	const completedCount = items.filter((item) => item.completed).length;
	const totalCount = items.length;
	const completionPercentage =
		totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

	return (
		<article className="rounded-lg border border-gray-200 bg-white">
			<header>
				<button
					onClick={() => setIsExpanded(!isExpanded)}
					className="flex w-full items-center justify-between p-4 text-left transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
					aria-expanded={isExpanded}
					aria-controls={`day-${day}-content`}
					aria-label={`${
						isExpanded ? "Collapse" : "Expand"
					} Day ${day}: ${theme}`}
				>
					<div className="flex-1">
						<h3 className="text-lg font-semibold text-gray-900">
							<span className="flex items-center gap-3">
								<span>Day {day}</span>
								<span
									className="text-sm font-normal text-gray-600"
									aria-hidden="true"
								>
									•
								</span>
								<span className="text-lg font-normal text-gray-700">
									{theme}
								</span>
							</span>
						</h3>
						<p className="mt-1 text-sm text-gray-600">
							{completedCount} of {totalCount} completed (
							{completionPercentage.toFixed(0)}%)
						</p>
					</div>

					<svg
						className={`h-5 w-5 text-gray-500 transition-transform ${
							isExpanded ? "rotate-180" : ""
						}`}
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
						aria-hidden="true"
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M19 9l-7 7-7-7"
						/>
					</svg>
				</button>
			</header>

			{isExpanded && (
				<section
					id={`day-${day}-content`}
					className="border-t border-gray-200 p-4"
				>
					<ul className="flex flex-col gap-3" role="list">
						{items.map((item) => (
							<TaskItem
								key={item.id || `${day}-${item.title}`}
								id={item.id || `${day}-${item.title}`}
								type={item.type}
								title={item.title}
								link={item.link}
								difficulty={item.difficulty}
								est_time={item.est_time}
								rationale={item.rationale}
								completed={item.completed}
								onToggle={onTaskToggle}
							/>
						))}
					</ul>
				</section>
			)}
		</article>
	);
}
