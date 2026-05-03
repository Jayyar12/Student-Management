import Modal from '@/Components/Modal';
import DangerButton from '@/Components/DangerButton';
import SecondaryButton from '@/Components/SecondaryButton';

export default function ConfirmDialog({ show, title, content, onConfirm, onClose, confirmText = 'Delete', processing = false }) {
    return (
        <Modal show={show} onClose={onClose} maxWidth="md">
            <div className="p-6">
                <h2 className="text-lg font-medium text-slate-900">
                    {title}
                </h2>

                <p className="mt-1 text-sm text-slate-600">
                    {content}
                </p>

                <div className="mt-6 flex justify-end">
                    <SecondaryButton onClick={onClose} disabled={processing}>
                        Cancel
                    </SecondaryButton>

                    <DangerButton className="ml-3 bg-rose-600 hover:bg-rose-500" disabled={processing} onClick={onConfirm}>
                        {confirmText}
                    </DangerButton>
                </div>
            </div>
        </Modal>
    );
}
