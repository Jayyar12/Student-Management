import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, useForm } from '@inertiajs/react';
import DataTable from '@/Components/DataTable';
import Pagination from '@/Components/Pagination';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import TextInput from '@/Components/TextInput';
import Modal from '@/Components/Modal';
import InputLabel from '@/Components/InputLabel';
import InputError from '@/Components/InputError';
import { useState, useEffect, useRef } from 'react';

export default function Index({ students, courses, filters }) {
    const [search, setSearch] = useState(filters.search || '');
    const [courseId, setCourseId] = useState(filters.course_id || '');
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const isFirstRender = useRef(true);

    const { data, setData, post, processing, errors, reset, clearErrors } = useForm({
        name: '',
        email: '',
        course_id: '',
    });

    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }

        const timer = setTimeout(() => {
            router.get(route('students.index'), { search, course_id: courseId }, {
                preserveState: true,
                replace: true,
            });
        }, 300);

        return () => clearTimeout(timer);
    }, [search, courseId]);

    const openCreateModal = () => {
        reset();
        clearErrors();
        setIsCreateModalOpen(true);
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('students.store'), {
            onSuccess: () => {
                setIsCreateModalOpen(false);
                reset();
            },
        });
    };

    const columns = [
        { label: 'Name' },
        { label: 'Email' },
        { label: 'Course' },
        { label: 'Actions', className: 'text-right' },
    ];

    const renderRow = (student) => (
        <tr key={student.id} className="hover:bg-slate-50 transition-colors">
            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{student.name}</td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{student.email}</td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                <span className="px-2 py-1 bg-slate-100 text-slate-700 rounded text-xs font-semibold">
                    {student.course?.course_name || 'Unassigned'}
                </span>
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <Link href={route('students.show', student.id)} className="text-indigo-600 hover:text-indigo-900 mr-4">
                    View Details
                </Link>
            </td>
        </tr>
    );

    return (
        <AuthenticatedLayout
            header={
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-semibold leading-tight text-slate-800">Students</h2>
                    <PrimaryButton onClick={openCreateModal} className="bg-indigo-600 hover:bg-indigo-700">
                        Add Student
                    </PrimaryButton>
                </div>
            }
        >
            <Head title="Students" />

            <div className="py-6 space-y-4">
                <div className="flex flex-col md:flex-row md:items-center space-y-2 md:space-y-0 md:space-x-4 bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
                    <div className="flex-1">
                        <TextInput
                            placeholder="Search by name..."
                            className="w-full"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <div className="w-full md:w-64">
                        <select
                            className="w-full border-slate-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm text-sm"
                            value={courseId}
                            onChange={(e) => setCourseId(e.target.value)}
                        >
                            <option value="">All Courses</option>
                            {courses.map(course => (
                                <option key={course.id} value={course.id}>{course.course_name}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <DataTable 
                    columns={columns} 
                    data={students.data} 
                    renderRow={renderRow} 
                    emptyMessage="No students match your search." 
                />
                
                <Pagination links={students.links} />
            </div>

            <Modal show={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} maxWidth="md">
                <form onSubmit={submit} className="p-6">
                    <h2 className="text-lg font-medium text-slate-900 mb-6">Register New Student</h2>
                    
                    <div className="space-y-4">
                        <div>
                            <InputLabel htmlFor="name" value="Full Name" />
                            <TextInput
                                id="name"
                                className="mt-1 block w-full"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                isFocused
                            />
                            <InputError message={errors.name} className="mt-2" />
                        </div>

                        <div>
                            <InputLabel htmlFor="email" value="Email Address" />
                            <TextInput
                                id="email"
                                type="email"
                                className="mt-1 block w-full"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                            />
                            <InputError message={errors.email} className="mt-2" />
                        </div>

                        <div>
                            <InputLabel htmlFor="course_id" value="Assigned Course" />
                            <select
                                id="course_id"
                                className="mt-1 block w-full border-slate-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                                value={data.course_id}
                                onChange={(e) => setData('course_id', e.target.value)}
                            >
                                <option value="">-- Select Course --</option>
                                {courses.map(course => (
                                    <option key={course.id} value={course.id}>{course.course_name}</option>
                                ))}
                            </select>
                            <InputError message={errors.course_id} className="mt-2" />
                        </div>
                    </div>

                    <div className="mt-6 flex justify-end space-x-3">
                        <SecondaryButton onClick={() => setIsCreateModalOpen(false)}>Cancel</SecondaryButton>
                        <PrimaryButton className="bg-indigo-600" disabled={processing}>
                            Create Student
                        </PrimaryButton>
                    </div>
                </form>
            </Modal>
        </AuthenticatedLayout>
    );
}
