"use client";

import { Spinner } from "../atoms";

export default function LoadingScreen({ company, role, days, types = [] }) {
	// Format types array into readable string
	const typesText =
		types.length > 0 ? types.join(", ") : "interview preparation";

	return (
		<div
			className="fixed inset-0 z-50 flex items-center justify-center"
			role="dialog"
			aria-modal="true"
			aria-labelledby="loading-heading"
			aria-describedby="loading-description"
		>

			<div
				className="absolute inset-0 bg-black/40 backdrop-blur-sm"
				aria-hidden="true"
				style={{ backdropFilter: "blur(4px)" }}
			/>


			<section className="relative z-10 mx-4 w-full max-w-xl rounded-lg bg-white p-8 shadow-lg">
				<header className="flex flex-col items-center gap-6 text-center">
					<Spinner size="lg" aria-hidden="true" />
					<div className="flex flex-col gap-2">
						<h2
							id="loading-heading"
							className="text-2xl font-semibold text-gray-900"
						>
							Building your plan for{" "}
							<strong className="font-bold text-blue-600">
								{company} {role}
							</strong>
							...
						</h2>
						<p id="loading-description" className="text-lg text-gray-600">
							Sizing tasks for{" "}
							<strong className="font-semibold">{days} days</strong>,{" "}
							<strong className="font-semibold">{typesText}</strong> focus.
						</p>
					</div>
				</header>
			</section>
		</div>
	);
}
