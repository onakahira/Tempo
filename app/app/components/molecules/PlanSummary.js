export default function PlanSummary({ company, role, summary }) {
	return (
		<section
			className="rounded-lg border border-gray-200 bg-white p-6"
			aria-labelledby="plan-summary-heading"
		>
			<h2 id="plan-summary-heading" className="mb-4 text-2xl font-semibold">
				{company} - {role}
			</h2>

			<dl className="flex flex-col gap-4">
				<div>
					<dt className="mb-2 font-medium text-gray-700">Focus Topics</dt>
					<dd>
						<nav className="flex flex-wrap gap-2" aria-label="Focus topics">
							{summary.focus.map((topic) => (
								<span
									key={topic}
									className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800"
								>
									{topic}
								</span>
							))}
						</nav>
					</dd>
				</div>

				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
					<div>
						<dt className="font-medium text-gray-700">Time per Day</dt>
						<dd className="text-lg text-gray-900">
							{summary.timePerDay} minutes
						</dd>
					</div>

					<div>
						<dt className="font-medium text-gray-700">Difficulty Curve</dt>
						<dd className="text-lg text-gray-900">{summary.difficultyCurve}</dd>
					</div>
				</div>
			</dl>
		</section>
	);
}
