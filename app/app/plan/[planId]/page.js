import Link from "next/link";
import { PlanDetails } from "@/app/components";
import { GET_PLAN } from "@/app/utils/constants";
import fetcher from "@/app/utils/fetcher";

export default async function PlanDetailPage({ params }) {
  const { planId } = await params;
  const data = await fetcher(GET_PLAN(planId));
  const plan = data.data.plan;

  // If plan doesn't exist → show Not Found screen
  if (!plan) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center p-6">
        <div className="text-center">
          <h1 className="mb-4 text-3xl font-bold text-gray-900">
            Plan Not Found
          </h1>
          <p className="mb-6 text-gray-600">
            The plan you're looking for doesn't exist.
          </p>
          <Link
            href="/"
            className="rounded-md bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  // Render the details component
  return <PlanDetails plan={plan} />;
}
