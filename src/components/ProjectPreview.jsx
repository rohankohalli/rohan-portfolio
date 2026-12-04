function JobTrackerPreview() {
    return (
        <div className="h-full min-h-48 bg-[#e9eff7] dark:bg-slate-950 p-4 sm:p-6 flex items-center justify-center">
            <div className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-lg shadow-md border border-slate-200 dark:border-slate-800 overflow-hidden -rotate-1">
                <div className="flex items-center gap-2 px-3 py-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="w-2 h-2 rounded-full bg-blue-600" />
                    <span className="text-[10px] font-semibold text-slate-700 dark:text-slate-200">Career Compass</span>
                    <span className="ml-auto text-[9px] text-slate-400">Job tracker</span>
                </div>
                <div className="p-3 grid grid-cols-[1fr_1.35fr] gap-3">
                    <div className="space-y-2">
                        <div className="text-[9px] text-slate-400 uppercase tracking-wide">Your search</div>
                        <div className="rounded-md bg-blue-50 dark:bg-blue-950/50 p-2">
                            <div className="h-1.5 w-14 rounded bg-blue-200 dark:bg-blue-800" />
                            <div className="mt-2 h-1.5 w-20 rounded bg-blue-100 dark:bg-blue-900" />
                        </div>
                        <div className="rounded-md border border-slate-100 dark:border-slate-800 p-2">
                            <div className="h-1.5 w-16 rounded bg-slate-200 dark:bg-slate-700" />
                            <div className="mt-2 h-1.5 w-12 rounded bg-slate-100 dark:bg-slate-800" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <div className="text-[9px] text-slate-400 uppercase tracking-wide">Application stages</div>
                        {['Applied', 'Interview', 'Follow up'].map((stage, index) => (
                            <div key={stage} className="flex items-center gap-2 rounded-md border border-slate-100 dark:border-slate-800 px-2 py-1.5">
                                <span className={`w-1.5 h-1.5 rounded-full ${index === 1 ? 'bg-amber-500' : 'bg-blue-500'}`} />
                                <span className="text-[9px] text-slate-600 dark:text-slate-300">{stage}</span>
                                <span className="ml-auto h-1 w-7 rounded bg-slate-100 dark:bg-slate-700" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

function EcommercePreview() {
    return (
        <div className="h-full min-h-48 bg-[#f2ede4] dark:bg-stone-950 p-4 flex items-center justify-center">
            <div className="w-full max-w-xs rounded-lg bg-[#fbfaf7] dark:bg-stone-900 p-3 shadow-sm -rotate-1">
                <div className="flex justify-between text-[9px] text-stone-500 dark:text-stone-400 pb-2 border-b border-stone-200 dark:border-stone-800">
                    <span className="font-semibold tracking-wide">STORE</span><span>SHOP / CART</span>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-2">
                    <div className="rounded bg-[#ded5c7] dark:bg-stone-800 h-20 flex items-end p-2"><div className="w-full h-8 rounded-t-full bg-[#bdad98] dark:bg-stone-700" /></div>
                    <div className="rounded bg-[#e8dfd2] dark:bg-stone-800 h-20 flex items-center justify-center"><div className="w-10 h-10 rounded-full border-[7px] border-[#b3a18a] dark:border-stone-600" /></div>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-1.5 text-[8px] text-stone-600 dark:text-stone-300"><span>Everyday essentials</span><span>Thoughtful details</span></div>
            </div>
        </div>
    );
}

function EventPreview() {
    return (
        <div className="h-full min-h-48 bg-[#f0e9e4] dark:bg-stone-950 p-4 flex items-center justify-center">
            <div className="w-full max-w-xs grid grid-cols-[0.9fr_1.1fr] gap-2 -rotate-1">
                <div className="rounded-lg bg-[#283b3a] text-white p-3 flex flex-col justify-between min-h-28">
                    <span className="text-[9px] text-white/60">EVENTON</span>
                    <span className="text-sm font-semibold leading-tight">Events, from<br />one place.</span>
                    <span className="text-[9px] text-white/60">HOST DASHBOARD</span>
                </div>
                <div className="space-y-2">
                    <div className="rounded-lg bg-white dark:bg-stone-900 p-2.5 shadow-sm">
                        <div className="w-5 h-1 rounded bg-rose-500 mb-2" />
                        <div className="h-1.5 w-20 rounded bg-stone-200 dark:bg-stone-700" />
                        <div className="h-1 w-14 rounded bg-stone-100 dark:bg-stone-800 mt-1.5" />
                    </div>
                    <div className="rounded-lg bg-[#e4c9b7] dark:bg-rose-950/40 px-2.5 py-2 text-[9px] text-stone-700 dark:text-stone-200">Host an event <span className="float-right">↗</span></div>
                </div>
            </div>
        </div>
    );
}

function PortfolioPreview() {
    return (
        <div className="h-full min-h-48 bg-[#e9eee9] dark:bg-emerald-950/30 p-4 flex items-center justify-center">
            <div className="w-full max-w-xs rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3 shadow-sm rotate-1">
                <div className="flex gap-1 pb-3"><i className="w-1.5 h-1.5 rounded-full bg-rose-300" /><i className="w-1.5 h-1.5 rounded-full bg-amber-300" /><i className="w-1.5 h-1.5 rounded-full bg-emerald-300" /></div>
                <div className="flex gap-3 items-center">
                    <div className="w-12 h-14 rounded bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-emerald-800 dark:text-emerald-300 text-lg font-semibold">RK</div>
                    <div className="flex-1"><div className="h-2 w-24 rounded bg-slate-700 dark:bg-slate-300" /><div className="h-1.5 w-full rounded bg-slate-100 dark:bg-slate-800 mt-2" /><div className="h-1.5 w-4/5 rounded bg-slate-100 dark:bg-slate-800 mt-1" /><div className="w-10 h-3 rounded-sm bg-emerald-700 mt-2" /></div>
                </div>
                <div className="grid grid-cols-3 gap-1.5 mt-3"><div className="h-5 rounded bg-slate-100 dark:bg-slate-800" /><div className="h-5 rounded bg-slate-100 dark:bg-slate-800" /><div className="h-5 rounded bg-slate-100 dark:bg-slate-800" /></div>
            </div>
        </div>
    );
}

const previewComponents = {
    'job-tracker': JobTrackerPreview,
    ecommerce: EcommercePreview,
    eventon: EventPreview,
    portfolio: PortfolioPreview,
};

export default function ProjectPreview({ type, title }) {
    const Preview = previewComponents[type];

    if (!Preview) {
        return <div className="h-full min-h-48 bg-slate-100 dark:bg-slate-950" role="img" aria-label={`${title} preview`} />;
    }

    return <div role="img" aria-label={`Illustrative preview of ${title}`}><Preview /></div>;
}
