import Button from "../../../components/Button";
import Modal from "../../../components/Modal";

interface NotesModalsProps {
  deleteNoteId: string | null;
  deleteForeverNoteId: string | null;
  onCloseDelete: () => void;
  onCloseDeleteForever: () => void;
  onDelete: () => void;
  onDeleteForever: () => void;
}

function NotesModals({
  deleteNoteId,
  deleteForeverNoteId,
  onCloseDelete,
  onCloseDeleteForever,
  onDelete,
  onDeleteForever,
}: NotesModalsProps) {
  return (
    <>
      <Modal
        isOpen={deleteNoteId !== null}
        onClose={onCloseDelete}
        title="Move to Trash"
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            Are you sure you want to move this note to Trash? You can restore
            it later.
          </p>

          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="secondary"
              onClick={onCloseDelete}
            >
              Cancel
            </Button>

            <Button
              type="button"
              variant="danger"
              onClick={onDelete}
            >
              Move to Trash
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={deleteForeverNoteId !== null}
        onClose={onCloseDeleteForever}
        title="Delete Forever"
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            Are you sure you want to permanently delete this note? This action
            cannot be undone.
          </p>

          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="secondary"
              onClick={onCloseDeleteForever}
            >
              Cancel
            </Button>

            <Button
              type="button"
              variant="danger"
              onClick={onDeleteForever}
            >
              Delete Forever
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}

export default NotesModals;