import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import DataTable from '@/Components/DataTable';
import Pagination from '@/Components/Pagination';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import Modal from '@/Components/Modal';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import ConfirmDialog from '@/Components/ConfirmDialog';
import { useState } from 'react';

export default function Index({ subjects }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingSubject, setEditingSubject] = useState(null);
    const [deletingSubject, setDeletingSubject] = useState(null);

    const { data, setData, post, put, delete: destroy, processing, errors, reset, clearErrors } = useForm({
        code: '',
        name: '',
    });

    const openModal = (subject = null) => {
        clearErrors();
        if (subject) {
            setEditingSubject(subject);
            setData({
                code: subject.code,
                name: subject.name,
            });
        } else {
            setEditingSubject(null);
            reset();
        }
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        reset();
        clearErrors();
        setEditingSubject(null);
    };

    const submit = (e) => {
        e.preventDefault();
        if (editingSubject) {
            put(route('subjects.update', editingSubject.id), {
                onSuccess: () => closeModal(),
            });
        } else {
            post(route('subjects.store'), {
                onSuccess: () => closeModal(),
            });
        }
    };

    const confirmDelete = (subject) => {
        setDeletingSubject(subject);
    };

    const handleDelete = () => {
        destroy(route('subjects.destroy', deletingSubject.id), {
            onSuccess: () => setDeletingSubject(null),
        });
    };

    const columns = [
        { label: 'Code', className: 'w-32' },
        { label: 'Subject Name' },
        { label: 'Active Enrollments' },
        { label: 'Actions', className: 'text-right' },
    ];

    const renderRow = (subject) => (
        <tr key={subject.id} className="hover:bg-slate-50 transition-colors">
            <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-900">{subject.code}</td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">{subject.name}</td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                    {subject.enrollments_count}
                </span>
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <button onClick={() => openModal(subject)} className="text-indigo-600 hover:text-indigo-900 mr-4 transition-colors">
                    Edit
                </button>
                <button onClick={() => confirmDelete(subject)} className="text-rose-600 hover:text-rose-900 transition-colors">
                    Delete
                </button>
            </td>
        </tr>
    );

    return (
        <AuthenticatedLayout
            header={
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-semibold leading-tight text-slate-800">Subjects</h2>
                    <PrimaryButton onClick={() => openModal()} className="bg-indigo-600 hover:bg-indigo-700">
                        Add Subject
                    </PrimaryButton>
                </div>
            }
        >
            <Head title="Subjects" />

            <div className="py-6">
                <DataTable columns={columns} data={subjects.data} renderRow={renderRow} emptyMessage="No subjects found." />
                <Pagination links={subjects.links} />
            </div>

            <Modal show={isModalOpen} onClose={closeModal} maxWidth="md">
                <form onSubmit={submit} className="p-6">
                    <h2 className="text-lg font-medium text-slate-900 mb-6">
                        {editingSubject ? 'Edit Subject' : 'Create Subject'}
                    </h2>

                    <div className="space-y-4">
                        <div>
                            <InputLabel htmlFor="code" value="Subject Code (e.g. CS101)" />
                            <TextInput
                                id="code"
                                type="text"
                                className="mt-1 block w-full focus:border-indigo-500 focus:ring-indigo-500"
                                value={data.code}
                                onChange={(e) => setData('code', e.target.value)}
                            />
                            <InputError message={errors.code} className="mt-2" />
                        </div>

                        <div>
                            <InputLabel htmlFor="name" value="Subject Name" />
                            <TextInput
                                id="name"
                                type="text"
                                className="mt-1 block w-full focus:border-indigo-500 focus:ring-indigo-500"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                            />
                            <InputError message={errors.name} className="mt-2" />
                        </div>
                    </div>

                    <div className="mt-6 flex justify-end">
                        <SecondaryButton onClick={closeModal} disabled={processing}>Cancel</SecondaryButton>
                        <PrimaryButton className="ml-3 bg-indigo-600 hover:bg-indigo-700" disabled={processing}>
                            {editingSubject ? 'Update' : 'Save'}
                        </PrimaryButton>
                    </div>
                </form>
            </Modal>

            <ConfirmDialog
                show={deletingSubject !== null}
                title="Delete Subject"
                content={`Are you sure you want to delete "${deletingSubject?.code} - ${deletingSubject?.name}"? If there are active enrollments, this will be prevented.`}
                onClose={() => setDeletingSubject(null)}
                onConfirm={handleDelete}
                processing={processing}
            />
        </AuthenticatedLayout>
    );
}
