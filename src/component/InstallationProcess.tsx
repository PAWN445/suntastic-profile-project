import { MessageSquare, Sun, FileText, ShieldCheck, Gauge, CircleCheck, Phone } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Consultation',
    icon: MessageSquare,
    text: 'Initial meeting to understand your energy needs.',
  },
  {
    number: '02',
    title: 'Site Survey',
    icon: Sun,
    text: 'On-site assessment of roof and electrical setup.',
  },
  {
    number: '03',
    title: 'Proposal',
    icon: FileText,
    text: 'Customized system design and cost proposal.',
  },
  {
    number: '04',
    title: 'Installation',
    icon: ShieldCheck,
    text: 'Professional panel and system installation.',
  },
  {
    number: '05',
    title: 'Testing',
    icon: Gauge,
    text: 'Full system testing and performance validation.',
  },
  {
    number: '06',
    title: 'Turnover',
    icon: CircleCheck,
    text: 'System handover with full client orientation.',
  },
  {
    number: '07',
    title: 'After Sales',
    icon: Phone,
    text: 'Ongoing support, monitoring and maintenance.',
  },
];

function InstallationProcess() {
  return (
    <section className="border-t border-[#E5E7EB] bg-[#F9F9F7] px-6 py-24 text-[#1A1A1A] md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E5E7EB] pb-12 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-amber-600">
              How We Work
            </p>
            <h2 className="mt-3 text-3xl font-light tracking-tight text-[#1A1A1A] md:text-5xl">
              Installation <span className="italic text-emerald-700">process.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-neutral-600">
            A streamlined 7-step journey from your first consultation to long-term system care.
          </p>
        </div>

        {/* Minimalist Steps Grid */}
        <ol className="mt-14 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <li
                key={step.title}
                className="group flex flex-col border-t border-neutral-300 pt-6 transition hover:border-emerald-700"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-neutral-400 transition group-hover:text-amber-600">
                    {step.number}
                  </span>
                  <Icon className="h-4 w-4 text-neutral-400 transition group-hover:text-emerald-700" />
                </div>
                <h3 className="mt-4 text-lg font-medium text-[#1A1A1A]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{step.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export default InstallationProcess;