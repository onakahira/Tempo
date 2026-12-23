"use client";

import { useState } from "react";
import Link from "next/link";
import { ProgressBar, PlanSummary, DayCard } from "@/app/components";
import { TOGGLE_ITEM_COMPLETED } from "@/app/utils/constants";
import fetcher from "@/app/utils/fetcher";

export default function PlanDetails({ plan: initialPlan }) {
	const [plan, setPlan] = useState(initialPlan);

	// Calculate overall progress
	const calculateProgress = (planData) => {
		let totalTasks = 0;
		let completedTasks = 0;

		planData.days.forEach((day) => {
			day.items.forEach((item) => {
				totalTasks++;
				if (item.completed) {
					completedTasks++;
				}
			});
		});

		return totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
	};

	const [progress, setProgress] = useState(calculateProgress(initialPlan));

	// Handle task toggle
	const handleTaskToggle = async (itemId) => {
		try {
			const result = await fetcher(TOGGLE_ITEM_COMPLETED(plan.id, itemId));
			const updatedPlan = result.data.toggleItemCompleted;

			// Update plan state
			setPlan(updatedPlan);

			// Recalculate and update progress
			const newProgress = calculateProgress(updatedPlan);
			setProgress(newProgress);
		} catch (error) {
			console.error("Error toggling task completion:", error);
			// Optionally show an error message to the user
		}
	};

	return (
		<main className="flex min-h-screen flex-col items-center p-6 sm:p-12 lg:p-24">
			<div className="w-full max-w-4xl">
				<nav className="mb-6" aria-label="Breadcrumb navigation">
					<Link
						href="/"
						className="inline-flex items-center gap-2 text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500"
						aria-label="Back to plans list"
					>
						<svg
							className="h-4 w-4"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
							aria-hidden="true"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
								d="M15 19l-7-7 7-7"
							/>
						</svg>
						Back to Plans
					</Link>
				</nav>

				<section className="mb-8" aria-labelledby="plan-summary-heading">
					<PlanSummary
						company={plan.company}
						role={plan.role}
						summary={plan.summary}
					/>
				</section>

				<section className="mb-8" aria-label="Overall progress">
					<h2 className="sr-only">Overall Progress</h2>
					<ProgressBar percentage={progress} />
				</section>

				<section aria-labelledby="daily-tasks-heading" className="mb-8">
					<h2 id="daily-tasks-heading" className="mb-4 text-xl font-semibold">
						Daily Tasks
					</h2>
					<div className="flex flex-col gap-4" role="list">
						{plan.days.map((day) => (
							<DayCard
								key={day.day}
								day={day.day}
								theme={day.theme}
								items={day.items}
								onTaskToggle={handleTaskToggle}
							/>
						))}
					</div>
				</section>
			</div>
		</main>
	);
}
