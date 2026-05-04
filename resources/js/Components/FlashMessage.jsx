import { usePage } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import { Transition } from '@headlessui/react';

export default function FlashMessage() {
    const { flash } = usePage().props;
    const [show, setShow] = useState(false);
    const [message, setMessage] = useState('');
    const [type, setType] = useState('');

    useEffect(() => {
        if (flash.success || flash.error || flash.warning) {
            setShow(true);
            if (flash.success) {
                setMessage(flash.success);
                setType('success');
            } else if (flash.error) {
                setMessage(flash.error);
                setType('error');
            } else if (flash.warning) {
                setMessage(flash.warning);
                setType('warning');
            }
            
            const timer = setTimeout(() => {
                setShow(false);
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [flash]);

    let bgColor = 'bg-slate-800';

    if (type === 'success') {
        bgColor = 'bg-emerald-600';
    } else if (type === 'error') {
        bgColor = 'bg-rose-600';
    } else if (type === 'warning') {
        bgColor = 'bg-amber-500';
    }

    return (
        <div aria-live="assertive" className="fixed inset-0 flex items-start px-4 py-6 pointer-events-none sm:p-6 sm:items-start z-50">
            <div className="w-full flex flex-col items-center sm:items-end space-y-4">
                <Transition
                    show={show}
                    enter="transform ease-out duration-300 transition"
                    enterFrom="translate-y-2 opacity-0 sm:translate-y-0 sm:translate-x-2"
                    enterTo="translate-y-0 opacity-100 sm:translate-x-0"
                    leave="transition ease-in duration-100"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className={`max-w-md w-full shadow-2xl rounded-xl pointer-events-auto ring-1 ring-black ring-opacity-5 overflow-hidden ${bgColor}`}>
                        <div className="p-5">
                            <div className="flex items-center">
                                <div className="w-0 flex-1 flex justify-between">
                                    <p className="w-0 flex-1 text-base font-semibold text-white">
                                        {message}
                                    </p>
                                </div>
                                <div className="ml-4 flex-shrink-0 flex">
                                    <button
                                        onClick={() => setShow(false)}
                                        className="bg-transparent rounded-md inline-flex text-white hover:text-slate-200 focus:outline-none transition-colors"
                                    >
                                        <span className="sr-only">Close</span>
                                        <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </Transition>
            </div>
        </div>
    );
}
