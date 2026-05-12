import ApplicationLogo from '@/Components/ApplicationLogo';
import Dropdown from '@/Components/Dropdown';
import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { Dialog, Transition, TransitionChild } from '@headlessui/react';
import FlashMessage from '@/Components/FlashMessage';
import { motion, AnimatePresence } from 'framer-motion';


export default function AuthenticatedLayout({ header, children }) {
    const user = usePage().props.auth.user;
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navigation = [
        {
            name: 'Dashboard',
            href: route('dashboard'),
            active: route().current('dashboard'),
            icon: (className) => (
                <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
            )
        },
        {
            name: 'Students',
            href: route('students.index'),
            active: route().current('students.*'),
            icon: (className) => (
                <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
            )
        },
        {
            name: 'Courses',
            href: route('courses.index'),
            active: route().current('courses.*'),
            icon: (className) => (
                <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
            )
        },
        {
            name: 'Subjects',
            href: route('subjects.index'),
            active: route().current('subjects.*'),
            icon: (className) => (
                <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
            )
        },
    ];

    return (
        <div className="min-h-screen bg-slate-50 flex">

            {/* Sidebar for Desktop */}
            <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0">
                <div className="flex-1 flex flex-col min-h-0 bg-slate-900">
                    <div className="flex items-center h-16 flex-shrink-0 px-4 bg-slate-900 border-b border-slate-800">
                        <Link href="/">
                            <ApplicationLogo className="block h-11 w-auto" />
                        </Link>
                        <span className="text-lg text-indigo-600 font-bold tracking-wider ml-3">SMS</span>
                    </div>
                    <div className="flex-1 flex flex-col overflow-y-auto pt-5 pb-4">
                        <nav className="mt-2 flex-1 px-2 space-y-1">
                            {navigation.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`${item.active
                                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'}
                                        group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-300 ease-in-out mb-1`}
                                >
                                    <motion.div
                                        className="flex items-center w-full"
                                        whileHover={{ x: 4 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        {item.icon(`mr-3 h-5 w-5 flex-shrink-0 ${item.active ? 'text-white' : 'text-slate-400 group-hover:text-slate-300'}`)}
                                        {item.name}
                                    </motion.div>
                                </Link>

                            ))}
                        </nav>
                    </div>
                </div>
                <div className="flex flex-shrink-0 bg-slate-800 p-4">
                    <div className="group block flex-shrink-0">
                        <div className="flex items-center">
                            <div className="h-10 w-10 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold">
                                {user.name.charAt(0)}
                            </div>
                            <div className="ml-3">
                                <p className="text-base font-medium text-white">{user.name}</p>
                                <p className="text-sm font-medium text-slate-400">{user.email}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile menu & Topbar */}
            <div className="flex flex-col w-full md:pl-64">
                <div className="sticky top-0 z-40 flex-shrink-0 flex h-16 bg-white/80 backdrop-blur-md border-b border-slate-200/50">
                    <div className="flex items-center md:hidden pl-2">
                        <button
                            type="button"
                            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 focus:outline-none transition-colors"
                            onClick={() => setIsMobileMenuOpen(true)}
                        >
                            <span className="sr-only">Open navigation</span>
                            <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    </div>

                    <div className="flex md:hidden items-center ml-4">
                        <span className="text-indigo-600 font-bold text-xl tracking-wider">SMS</span>
                    </div>

                    <div className="flex-1 px-4 sm:px-2 flex justify-end">
                        <div className="ml-4 flex items-center md:ml-6">
                            {/* Profile Dropdown */}
                            <div className="relative ml-3">
                                <Dropdown>
                                    <Dropdown.Trigger>
                                        <span className="inline-flex rounded-md font-extrabold">
                                            <button
                                                type="button"
                                                className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-slate-500 bg-white hover:text-slate-700 focus:outline-none transition ease-in-out duration-150"
                                            >
                                                {user.name}

                                                <svg
                                                    className="ml-2 -mr-0.5 h-4 w-4"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 20 20"
                                                    fill="currentColor"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                            </button>
                                        </span>
                                    </Dropdown.Trigger>

                                    <Dropdown.Content>
                                        <Dropdown.Link href={route('profile.edit')}>Profile</Dropdown.Link>
                                        <Dropdown.Link href={route('logout')} method="post" as="button">Log Out</Dropdown.Link>
                                    </Dropdown.Content>
                                </Dropdown>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Global Flash Messages */}
                <FlashMessage />

                {header && (
                    <header className="bg-white shadow-sm">
                        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                            {header}
                        </div>
                    </header>
                )}

                <main className="flex-1 relative focus:outline-none">
                    <div className="py-6">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={usePage().url}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 10 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    {children}
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </main>

            </div>

            {/* Mobile Slide-over Sidebar (Appropriate DOM Position for Portals) */}
            <Transition show={isMobileMenuOpen}>
                <Dialog onClose={setIsMobileMenuOpen} className="relative z-40 md:hidden">
                    <TransitionChild
                        enter="transition-opacity ease-linear duration-400"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="transition-opacity ease-linear duration-400"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" />
                    </TransitionChild>

                    <div className="fixed inset-0 flex">
                        <TransitionChild
                            enter="transition ease-in-out duration-300 transform"
                            enterFrom="-translate-x-full"
                            enterTo="translate-x-0"
                            leave="transition ease-in-out duration-300 transform"
                            leaveFrom="translate-x-0"
                            leaveTo="-translate-x-full"
                        >
                            <Dialog.Panel className="relative flex w-3/5 flex-col bg-slate-900 shadow-2xl">
                                <div className="flex h-16 flex-shrink-0 items-center bg-slate-900 px-4 border-b border-slate-800">
                                    <ApplicationLogo className="h-9 w-auto" />
                                    <span className="ml-3 text-white font-bold text-lg tracking-wider">SMS</span>
                                </div>

                                <div className="flex-1 overflow-y-auto px-4 pt-4 pb-6">
                                    <nav className="mt-2 space-y-1 px-2">
                                        {navigation.map((item) => (
                                            <Link
                                                key={item.name}
                                                href={item.href}
                                                onClick={() => setIsMobileMenuOpen(false)}
                                                className={`${item.active
                                                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                                                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                                                    } group flex items-end justify-start px-4 py-3 text-base font-medium rounded-xl transition-all duration-300`}
                                            >
                                                {item.icon(`mr-4 h-6 w-6 flex-shrink-0 ${item.active ? 'text-white' : 'text-slate-400 group-hover:text-slate-300'}`)}
                                                {item.name}
                                            </Link>
                                        ))}
                                    </nav>
                                </div>

                                <div className="flex flex-shrink-0 bg-slate-800 p-4">
                                    <div className="group block flex-shrink-0">
                                        <div className="flex items-center">
                                            <div className="h-10 w-10 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold">
                                                {user.name.charAt(0)}
                                            </div>
                                            <div className="ml-3">
                                                <p className="text-base font-medium text-white">{user.name}</p>
                                                <p className="text-sm font-medium text-slate-400">{user.email}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Dialog.Panel>
                        </TransitionChild>
                    </div>
                </Dialog>
            </Transition>
        </div>
    );
}
