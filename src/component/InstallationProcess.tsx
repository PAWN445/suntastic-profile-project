import { MessageSquare, Sun, FileText, ShieldCheck, Gauge, CircleCheck, Phone, ArrowRight, ArrowDown } from 'lucide-react';

const steps = [
    { title: "Consultation", icon: MessageSquare, text: "Initial meeting to understand your energy needs" },
    { title: "Site Survey", icon: Sun, text: "On-site assessment of roof and electrical setup" },
    { title: "Proposal", icon: FileText, text: "Customized system design and cost proposal" },
    { title: "Installation", icon: ShieldCheck, text: "Professional panel and system installation" },
    { title: "Testing", icon: Gauge, text: "Full system testing and performance validation" },
    { title: "Turnover", icon: CircleCheck, text: "System handover with full client orientation" },
    { title: "After Sales", icon: Phone, text: "Ongoing support, monitoring and maintenance" },
];

function InstallationProcess(){
    return(
        <section className="w-full bg-white px-6 py-16">
            <div className="mx-auto max-w-7xl">
                <p className="text-sm font-bold tracking-widest text-green-700">HOW WE WORK</p>
                <h2 className="mt-2 text-3xl font-black">Installation Process</h2>
                <div className="mt-3 h-1 w-16 bg-green-700" />

                <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
                    {steps.map((step, index) => (
                        <li key={step.title} className="relative flex flex-col items-center gap-4">
                            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-green-700 font-bold text-white">
                                {index + 1}
                            </span>

                            {/* Arrow papunta sa susunod na numero (malapad na screen) */}
                            {index < steps.length - 1 && (
                                <div aria-hidden="true" className="absolute top-0 left-[calc(50%+2rem)] hidden h-12 w-[calc(100%-3rem)] items-center text-green-600 xl:flex">
                                    <div className="h-0.5 flex-1 bg-green-600" />
                                    <ArrowRight className="-ml-4 h-5 w-5" />
                                </div>
                            )}

                            <div className="flex w-full flex-1 flex-col items-center rounded-lg border-t-4 border-green-700 bg-stone-50 p-4 text-center shadow">
                                <step.icon className="h-7 w-7 text-green-700" />
                                <h3 className="mt-3 font-bold">{step.title}</h3>
                                <p className="mt-2 text-sm text-gray-600">{step.text}</p>
                            </div>

                            {/* Arrow pababa (phone) */}
                            {index < steps.length - 1 && (
                                <ArrowDown aria-hidden="true" className="h-6 w-6 text-green-600 sm:hidden" />
                            )}
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}

export default InstallationProcess