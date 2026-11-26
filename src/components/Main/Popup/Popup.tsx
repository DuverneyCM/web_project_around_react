type PopupProps = {
  title?: string;
  children: React.ReactNode;
  onClose: () => void;
  isOpen: boolean;
  contentClassName?: string;
};

export default function Popup(props: PopupProps): React.JSX.Element {
  //los hijos son el contenido de la ventana emergente
  const {title, children, onClose, isOpen, contentClassName} = props;
  return (
    <div className={`popup ${isOpen ? 'popup_is-opened' : ''}`}>
      <div className={`popup__content ${contentClassName ?? ''}`}>
        <button
          aria-label="Cerrar ventana emergente"
          className="popup__close"
          type="button"
          onClick={onClose}
        ></button>
        {title && <h3 className='popup__title'>{title}</h3>}
        {children}
      </div>
    </div>
  )
}