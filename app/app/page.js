import { PlanForm, PlansList } from '@/app/components';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center p-6 sm:p-12 lg:p-24">
      <header className="mb-8 w-full max-w-3xl text-center">
        <h1 className="text-4xl mb-2 font-bold font-bold font-style: italic">Tempo</h1>
        <h3 className="text-xl font-medium">
          Create your next interview prep plan in seconds.
        </h3>
      </header>

      <main className="flex w-full max-w-3xl flex-col gap-8">
        <section>
          <PlanForm />
        </section>
        <section aria-labelledby="plans-heading">
          <PlansList />
        </section>
      </main>
    </div>
  );
}
