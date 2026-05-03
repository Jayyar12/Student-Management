import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router } from '@inertiajs/react';
import DataTable from '@/Components/DataTable';
import Pagination from '@/Components/Pagination';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import DangerButton from '@/Components/DangerButton';
import Modal from '@/Components/Modal';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import ConfirmDialog from '@/Components/ConfirmDialog';
import { useState } from 'react';

export default function Index({ courses }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCourse, setEditingCourse] = useState(null);
    const [deletingCourse, setDeletingCourse] = useState(null);

    const { data, setData, post, put, delete: destroy, processing, errors, reset, clearErrors } = useForm({
        course_name: '',
    });

    const openModal = (course = null) => {
        clearErrors();
        if (course) {
            setEditingCourse(course);
            setData('course_name', course.course_name);
        } else {
            setEditingCourse(null);
            reset();
        }
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        reset();
        clearErrors();
        setEditingCourse(null);
    };

    const submit = (e) => {
        e.preventDefault();
        if (editingCourse) {
            put(route('courses.update', editingCourse.id), {
                onSuccess: () => closeModal(),
            });
        } else {
            post(route('courses.store'), {
                onSuccess: () => closeModal(),
            });
        }
    };

    const confirmDelete = (course) => {
        setDeletingCourse(course);
    };

    const handleDelete = () => {
        destroy(route('courses.destroy', deletingCourse.id), {
            onSuccess: () => setDeletingCourse(null),
        });
    };

    const columns = [
        { label: 'ID', className: 'w-16' },
        { label: 'Course Name' },
        { label: 'Students Enrolled' },
        { label: 'Actions', className: 'text-right' },
    ];

    const renderRow = (course, index) => (
        <tr key={course.id} className="hover:bg-slate-50 transition-colors">
            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{course.id}</td>
            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{course.course_name}</td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                    {course.students_count}
                </span>
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <button onClick={() => openModal(course)} className="text-indigo-600 hover:text-indigo-900 mr-4 transition-colors">
                    Edit
                </button>
                <button onClick={() => confirmDelete(course)} className="text-rose-600 hover:text-rose-900 transition-colors">
                    Delete
                </button>
            </td>
        </tr>
    );

    return (
        <AuthenticatedLayout
            header={
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-semibold leading-tight text-slate-800">Courses</h2>
                    <PrimaryButton onClick={() => openModal()} className="bg-indigo-600 hover:bg-indigo-700">
                        Add Course
                    </PrimaryButton>
                </div>
            }
        >
            <Head title="Courses" />

            <div className="py-6">
                <DataTable columns={columns} data={courses.data} renderRow={renderRow} emptyMessage="No courses found." />
                <Pagination links={courses.links} />
            </div>

            <Modal show={isModalOpen} onClose={closeModal} maxWidth="sm">
                <form onSubmit={submit} className="p-6">
                    <h2 className="text-lg font-medium text-slate-900 mb-6">
                        {editingCourse ? 'Edit Course' : 'Create Course'}
                    </h2>

                    <div>
                        <InputLabel htmlFor="course_name" value="Course Name (e.g. BSCS)" />
                        <TextInput
                            id="course_name"
                            type="text"
                            className="mt-1 block w-full focus:border-indigo-500 focus:ring-indigo-500"
                            value={data.course_name}
                            onChange={(e) => setData('course_name', e.target.value)}
                            isFocused={true}
                        />
                        <InputError message={errors.course_name} className="mt-2" />
                    </div>

                    <div className="mt-6 flex justify-end">
                        <SecondaryButton onClick={closeModal} disabled={processing}>Cancel</SecondaryButton>
                        <PrimaryButton className="ml-3 bg-indigo-600 hover:bg-indigo-700" disabled={processing}>
                            {editingCourse ? 'Update' : 'Save'}
                        </PrimaryButton>
                    </div>
                </form>
            </Modal>

            <ConfirmDialog
                show={deletingCourse !== null}
                title="Delete Course"
                content={`Are you sure you want to delete the course "${deletingCourse?.course_name}"? If students are enrolled, this action will be rejected.`}
                onClose={() => setDeletingCourse(null)}
                onConfirm={handleDelete}
                processing={processing}
            />
        </AuthenticatedLayout>
    );
}
