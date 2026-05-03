import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, router } from '@inertiajs/react';
import DataTable from '@/Components/DataTable';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import DangerButton from '@/Components/DangerButton';
import Modal from '@/Components/Modal';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import ConfirmDialog from '@/Components/ConfirmDialog';
import { useState } from 'react';

export default function Show({ student, subjects, courses }) {
    const [isEnrollModalOpen, setIsEnrollModalOpen] = useState(false);
    const [isGradeModalOpen, setIsGradeModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isDeleteStudentModalOpen, setIsDeleteStudentModalOpen] = useState(false);
    const [selectedEnrollment, setSelectedEnrollment] = useState(null);
    const [isDeleteEnrollmentModalOpen, setIsDeleteEnrollmentModalOpen] = useState(false);

    // Edit Student Form
    const editStudentForm = useForm({
        name: student.name,
        email: student.email,
        course_id: student.course_id,
    });

    // Enrollment Form
    const enrollForm = useForm({
        student_id: student.id,
        subject_id: '',
        grade: '',
    });

    // Grade Update Form
    const gradeForm = useForm({
        grade: '',
    });

    const submitEditStudent = (e) => {
        e.preventDefault();
        editStudentForm.put(route('students.update', student.id), {
            onSuccess: () => setIsEditModalOpen(false),
        });
    };

    const submitDeleteStudent = () => {
        router.delete(route('students.destroy', student.id));
    };

    const openEnrollModal = () => {
        enrollForm.reset();
        setIsEnrollModalOpen(true);
    };

    const submitEnroll = (e) => {
        e.preventDefault();
        enrollForm.post(route('enrollments.store'), {
            onSuccess: () => setIsEnrollModalOpen(false),
        });
    };

    const openGradeModal = (enrollment) => {
        setSelectedEnrollment(enrollment);
        gradeForm.setData('grade', enrollment.grade || '');
        setIsGradeModalOpen(true);
    };

    const submitGrade = (e) => {
        e.preventDefault();
        gradeForm.put(route('enrollments.update', selectedEnrollment.id), {
            onSuccess: () => setIsGradeModalOpen(false),
        });
    };

    const handleDeleteEnrollment = (enrollment) => {
        setSelectedEnrollment(enrollment);
        setIsDeleteEnrollmentModalOpen(true);
    };

    const confirmDeleteEnrollment = () => {
        router.delete(route('enrollments.destroy', selectedEnrollment.id), {
            onSuccess: () => setIsDeleteEnrollmentModalOpen(false),
        });
    };

    const columns = [
        { label: 'Subject Code', className: 'w-32' },
        { label: 'Subject Name' },
        { label: 'Grade' },
        { label: 'Actions', className: 'text-right' },
    ];

    const renderRow = (enrollment) => (
        <tr key={enrollment.id} className="hover:bg-slate-50 transition-colors">
            <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-900">{enrollment.subject.code}</td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">{enrollment.subject.name}</td>
            <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold">
                {enrollment.grade !== null ? (
                    <span className="text-slate-900">{parseFloat(enrollment.grade).toFixed(2)}</span>
                ) : (
                    <span className="text-amber-500 italic">Not yet graded</span>
                )}
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <button onClick={() => openGradeModal(enrollment)} className="text-indigo-600 hover:text-indigo-900 mr-4">
                    Update Grade
                </button>
                <button onClick={() => handleDeleteEnrollment(enrollment)} className="text-rose-600 hover:text-rose-900">
                    Remove
                </button>
            </td>
        </tr>
    );

    return (
        <AuthenticatedLayout
            header={
                <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-4">
                        <Link 
                            href={route('students.index')} 
                            className="p-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:text-indigo-600 hover:border-indigo-100 transition-all shadow-sm group"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                        </Link>
                        <h2 className="text-xl font-semibold leading-tight text-slate-800">
                            Student Details
                        </h2>
                    </div>
                    <div className="flex space-x-3">
                        <SecondaryButton onClick={() => setIsEditModalOpen(true)}>
                            Edit Student
                        </SecondaryButton>
                        <DangerButton onClick={() => setIsDeleteStudentModalOpen(true)}>
                            Delete Student
                        </DangerButton>
                    </div>
                </div>
            }
        >
            <Head title={`Student - ${student.name}`} />

            <div className="py-6 space-y-8">
                {/* Profile Section */}
                <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider">Basic Information</h3>
                            <div className="mt-4 space-y-2">
                                <p className="text-lg font-bold text-slate-900">{student.name}</p>
                                <p className="text-sm text-slate-600">{student.email}</p>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider">Course Assignment</h3>
                            <div className="mt-4">
                                <span className="inline-flex items-center px-4 py-2 rounded-md text-sm font-bold bg-slate-900 text-white">
                                    {student.course?.course_name || 'No Course Assigned'}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Enrollments Section */}
                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <h3 className="text-lg font-bold text-slate-800">Subject Enrollments</h3>
                        <PrimaryButton onClick={openEnrollModal} className="bg-indigo-600">
                            Enroll in Subject
                        </PrimaryButton>
                    </div>

                    <DataTable 
                        columns={columns} 
                        data={student.enrollments} 
                        renderRow={renderRow} 
                        emptyMessage="This student is not enrolled in any subjects." 
                    />
                </div>
            </div>

            {/* Edit Student Modal */}
            <Modal show={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} maxWidth="md">
                <form onSubmit={submitEditStudent} className="p-6">
                    <h2 className="text-lg font-medium text-slate-900 mb-6">Edit Student Information</h2>
                    <div className="space-y-4">
                        <div>
                            <InputLabel htmlFor="edit_name" value="Full Name" />
                            <TextInput
                                id="edit_name"
                                className="mt-1 block w-full"
                                value={editStudentForm.data.name}
                                onChange={(e) => editStudentForm.setData('name', e.target.value)}
                            />
                            <InputError message={editStudentForm.errors.name} className="mt-2" />
                        </div>
                        <div>
                            <InputLabel htmlFor="edit_email" value="Email Address" />
                            <TextInput
                                id="edit_email"
                                type="email"
                                className="mt-1 block w-full"
                                value={editStudentForm.data.email}
                                onChange={(e) => editStudentForm.setData('email', e.target.value)}
                            />
                            <InputError message={editStudentForm.errors.email} className="mt-2" />
                        </div>
                        <div>
                            <InputLabel htmlFor="edit_course_id" value="Assigned Course" />
                            <select
                                id="edit_course_id"
                                className="mt-1 block w-full border-slate-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                                value={editStudentForm.data.course_id}
                                onChange={(e) => editStudentForm.setData('course_id', e.target.value)}
                            >
                                {courses.map(course => (
                                    <option key={course.id} value={course.id}>{course.course_name}</option>
                                ))}
                            </select>
                            <InputError message={editStudentForm.errors.course_id} className="mt-2" />
                        </div>
                    </div>
                    <div className="mt-6 flex justify-end space-x-3">
                        <SecondaryButton onClick={() => setIsEditModalOpen(false)}>Cancel</SecondaryButton>
                        <PrimaryButton className="bg-indigo-600" disabled={editStudentForm.processing}>
                            Update Information
                        </PrimaryButton>
                    </div>
                </form>
            </Modal>

            {/* Enroll Modal */}
            <Modal show={isEnrollModalOpen} onClose={() => setIsEnrollModalOpen(false)} maxWidth="md">
                <form onSubmit={submitEnroll} className="p-6">
                    <h2 className="text-lg font-medium text-slate-900 mb-6">Enroll Student in Subject</h2>
                    
                    <div className="space-y-4">
                        <div>
                            <InputLabel htmlFor="subject_id" value="Select Subject" />
                            <select
                                id="subject_id"
                                className="mt-1 block w-full border-slate-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                                value={enrollForm.data.subject_id}
                                onChange={(e) => enrollForm.setData('subject_id', e.target.value)}
                            >
                                <option value="">-- Choose a Subject --</option>
                                {subjects.map(subject => (
                                    <option key={subject.id} value={subject.id}>
                                        {subject.code} - {subject.name}
                                    </option>
                                ))}
                            </select>
                            <InputError message={enrollForm.errors.subject_id} className="mt-2" />
                        </div>

                        <div>
                            <InputLabel htmlFor="grade" value="Initial Grade (Optional)" />
                            <TextInput
                                id="grade"
                                type="number"
                                step="0.01"
                                className="mt-1 block w-full"
                                value={enrollForm.data.grade}
                                onChange={(e) => enrollForm.setData('grade', e.target.value)}
                            />
                            <InputError message={enrollForm.errors.grade} className="mt-2" />
                        </div>
                    </div>

                    <div className="mt-6 flex justify-end space-x-3">
                        <SecondaryButton onClick={() => setIsEnrollModalOpen(false)}>Cancel</SecondaryButton>
                        <PrimaryButton className="bg-indigo-600" disabled={enrollForm.processing}>
                            Enroll Student
                        </PrimaryButton>
                    </div>
                </form>
            </Modal>

            {/* Grade Update Modal */}
            <Modal show={isGradeModalOpen} onClose={() => setIsGradeModalOpen(false)} maxWidth="sm">
                <form onSubmit={submitGrade} className="p-6">
                    <h2 className="text-lg font-medium text-slate-900 mb-4">Update Grade</h2>
                    <p className="text-sm text-slate-600 mb-4">
                        Subject: <span className="font-bold">{selectedEnrollment?.subject.code}</span>
                    </p>

                    <div>
                        <InputLabel htmlFor="grade_update" value="Score (0.00 - 100.00)" />
                        <TextInput
                            id="grade_update"
                            type="number"
                            step="0.01"
                            className="mt-1 block w-full"
                            value={gradeForm.data.grade}
                            onChange={(e) => gradeForm.setData('grade', e.target.value)}
                            isFocused
                        />
                        <InputError message={gradeForm.errors.grade} className="mt-2" />
                    </div>

                    <div className="mt-6 flex justify-end space-x-3">
                        <SecondaryButton onClick={() => setIsGradeModalOpen(false)}>Cancel</SecondaryButton>
                        <PrimaryButton className="bg-indigo-600" disabled={gradeForm.processing}>
                            Save Grade
                        </PrimaryButton>
                    </div>
                </form>
            </Modal>

            <ConfirmDialog 
                show={isDeleteEnrollmentModalOpen}
                title="Remove Enrollment"
                content={`Are you sure you want to remove the enrollment for ${selectedEnrollment?.subject.code}? This will delete the grade history for this subject.`}
                onClose={() => setIsDeleteEnrollmentModalOpen(false)}
                onConfirm={confirmDeleteEnrollment}
            />

            <ConfirmDialog 
                show={isDeleteStudentModalOpen}
                title="Delete Student Record"
                content={`Are you sure you want to delete ${student.name}'s record? This action will archive the student and all their enrollment history.`}
                onClose={() => setIsDeleteStudentModalOpen(false)}
                onConfirm={submitDeleteStudent}
                confirmText="Archive Student"
            />
        </AuthenticatedLayout>
    );
}
