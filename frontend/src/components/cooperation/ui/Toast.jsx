
export default function Toast({ message, onClose }) {
    return (
        <div className={'toast'}>
            <span className={'text--mint‑turquoise'}>///</span>
            <span>{message}</span>
            <button
                className={'toast--close'}
                onClick={onClose}>
                ×
            </button>
        </div>
    );
}