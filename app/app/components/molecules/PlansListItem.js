import Link from "next/link";
import { DELETE_PLAN } from "@/app/utils/constants";
import fetcher from "@/app/utils/fetcher";

export default function PlansListItem({ planId, plan, onDelete }) {
	const handleDeletePlan = async (planId, e) => {
		e.preventDefault();
		e.stopPropagation();

		if (
			window.confirm(
				`Are you sure you want to delete the plan for ${plan.company} - ${plan.role}?`
			)
		) {
			try {
				const result = await fetcher(DELETE_PLAN(planId));
				if (result?.data?.deletePlan) {
					console.log("Plan successfully deleted.");
					// Call the parent's onDelete callback to refresh the list
					if (onDelete) {
						onDelete();
					}
				} else {
					console.log("Plan could not be deleted.", result);
				}
			} catch (error) {
				console.error(`Error deleting plan ${planId}: `, error);
			}
		}
	};

	return (
		<li key={planId}>
			<article className="relative rounded-lg border border-gray-200 bg-white p-4 transition-shadow hover:shadow-md">
				<Link
					href={`/plan/${planId}`}
					className="block focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
					aria-label={`View plan for ${plan.company} - ${plan.role}`}
				>
					<h3 className="text-lg font-medium text-gray-900">
						{plan.company} - {plan.role}
					</h3>
					<dl
						className="mt-2 flex flex-wrap gap-2 text-sm text-gray-600"
						aria-label="Plan details"
					>
						<dt className="sr-only">Created date</dt>
						<dd>
							<time dateTime={plan.createdAt}>
								{new Date(plan.createdAt).toLocaleDateString("en-US", {
									month: "short",
									day: "numeric",
									year: "numeric",
								})}
							</time>
						</dd>
						<span aria-hidden="true" className="text-gray-400">
							•
						</span>
						<dt className="sr-only">Duration</dt>
						<dd>{plan.days.length} days</dd>
						<span aria-hidden="true" className="text-gray-400">
							•
						</span>
						<dt className="sr-only">Time per day</dt>
						<dd>{plan.summary.timePerDay} min/day</dd>
					</dl>
					<nav className="mt-2 flex flex-wrap gap-2" aria-label="Focus topics">
						{plan.summary.focus.map((topic) => (
							<span
								key={topic}
								className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-800"
							>
								{topic}
							</span>
						))}
					</nav>
				</Link>
				<button
					onClick={(e) => handleDeletePlan(planId, e)}
					className="absolute top-2 right-2 rounded-md p-2 text-gray-400 hover:bg-red-50 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-red-500"
					aria-label={`Delete plan for ${plan.company} - ${plan.role}`}
				>
					<svg
						className="h-5 w-5"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
						aria-hidden="true"
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
						/>
					</svg>
				</button>
			</article>
		</li>
	);
}
