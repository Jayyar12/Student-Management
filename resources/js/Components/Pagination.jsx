import { Link } from '@inertiajs/react';

export default function Pagination({ links }) {
    if (!links || links.length <= 3) return null;

    return (
        <div className="flex flex-wrap mt-6 items-center justify-center space-x-1">
            {links.map((link, index) => {
                if (link.url === null) {
                    return (
                        <div
                            key={index}
                            className="mb-1 px-3 py-2 text-sm leading-4 text-slate-400 border border-slate-200 rounded-md bg-slate-50 cursor-not-allowed"
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        />
                    );
                }

                return (
                    <Link
                        key={index}
                        href={link.url}
                        className={`mb-1 px-3 py-2 text-sm leading-4 border rounded-md transition-colors ${
                            link.active
                                ? 'bg-indigo-600 text-white border-indigo-600 hover:bg-indigo-700'
                                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50 focus:border-indigo-500'
                        }`}
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                );
            })}
        </div>
    );
}
