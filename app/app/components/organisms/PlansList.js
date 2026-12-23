"use client";

import useSWR from "swr";
import { useState, useEffect } from "react";
import PlansListItem from "../molecules/PlansListItem";
import { GET_PLANS } from "@/app/utils/constants";
import fetcher from "@/app/utils/fetcher";

export default function PlansList() {
	const [plans, setPlans] = useState([]);

	const { data, error, isLoading, mutate } = useSWR("GetPlans", () =>
		fetcher(GET_PLANS)
	);

	useEffect(() => {
		if (data?.data?.plans) {
			const sortedPlans = [...data.data.plans].sort(
				(a, b) => new Date(b.createdAt) - new Date(a.createdAt)
			);
			const plansObject = {};
			sortedPlans.forEach((p) => {
				plansObject[p.id] = { ...p };
			});
			setPlans(plansObject);
		}
	}, [data]);

	// Convert plans object to array of [planId, plan] entries
	const planEntries = plans ? Object.entries(plans) : [];

	if (planEntries.length === 0) {
		return (
			<section
				className="rounded-lg border border-gray-200 bg-gray-50 p-8 text-center"
				aria-label="Empty plans list"
			>
				<p className="text-gray-600">
					No plans yet. Create your first interview prep plan above!
				</p>
			</section>
		);
	}

	return (
		<section aria-labelledby="plans-heading">
			<h2 id="plans-heading" className="mb-4 text-2xl font-semibold">
				Your plans
			</h2>
			<ul className="flex flex-col gap-3" role="list">
				{planEntries.map(([planId, plan]) => (
					<PlansListItem
						key={planId}
						planId={planId}
						plan={plan}
						onDelete={() => mutate()}
					/>
				))}
			</ul>
		</section>
	);
}
