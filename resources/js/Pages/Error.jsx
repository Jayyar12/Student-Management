import { Link, Head } from '@inertiajs/react';
import PrimaryButton from '@/Components/PrimaryButton';

export default function Error({ status }) {
    const title = {
        503: '503: Service Unavailable',
        500: '500: Server Error',
        404: '404: Page Not Found',
        403: '403: Forbidden',
    }[status] || 'Error';

    const description = {
        503: 'Sorry, we are doing some maintenance. Please check back soon.',
        500: 'Whoops, something went wrong on our servers.',
        404: 'Sorry, the page you are looking for could not be found.',
        403: 'Sorry, you are forbidden from accessing this page.',
    }[status] || 'An unexpected error has occurred.';

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center px-6 py-24 sm:py-32 lg:px-8">
            <Head title={title} />
            <div className="text-center">
                <p className="text-6xl font-bold text-indigo-600 animate-bounce">{status}</p>
                <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">{title}</h1>
                <p className="mt-6 text-base leading-7 text-slate-600 max-w-lg mx-auto">
                    {description}
                </p>
                <div className="mt-10 flex items-center justify-center gap-x-6">
                    <Link href={route('dashboard')}>
                        <PrimaryButton className="bg-indigo-600 hover:bg-indigo-700">
                            Back to Dashboard
                        </PrimaryButton>
                    </Link>
                    <Link href="/" className="text-sm font-semibold text-slate-900 hover:text-indigo-600 transition-colors">
                        Contact Support <span aria-hidden="true">&rarr;</span>
                    </Link>
                </div>
            </div>
            
            <div className="mt-16 w-full max-w-sm">
                <div className="relative">
                    <div className="absolute inset-0 flex items-center" aria-hidden="true">
                        <div className="w-full border-t border-slate-200"></div>
                    </div>
                    <div className="relative flex justify-center text-sm font-medium leading-6">
                        <span className="bg-slate-50 px-6 text-slate-400 italic">Student Management System</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
