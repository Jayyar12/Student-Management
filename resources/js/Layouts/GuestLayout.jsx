import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="min-h-screen flex flex-col sm:justify-center items-center pt-6 sm:pt-0 bg-gray-100 px-4">
            <div className="w-full sm:max-w-md mt-6">
                <div className="flex flex-col items-center justify-center mb-8">
                    <Link href="/" className="mb-4">
                        <ApplicationLogo className="h-24 w-auto drop-shadow-sm" />
                    </Link>
                    <h1 className="text-2xl font-extrabold text-center text-slate-800 tracking-tight">
                        Student Management System
                    </h1>
                </div>

                <div className="w-full overflow-hidden bg-white px-6 py-8 shadow-xl rounded-2xl border border-gray-100">
                    {children}
                </div>
            </div>
        </div>
    );
}
