import type { CardData, PopupConfig } from '../../../types/types.ts';
import ImagePopup from '../Popup/ImagePopup/ImagePopup.tsx'

type CardProps = { 
  card: CardData, 
  onImageClick: (popup: PopupConfig) => void;
};

export default function Card(props: CardProps):React.JSX.Element {
  const { name, link } = props.card;

  const imageComponent:PopupConfig = { 
    contentClassName: 'popup__content_content_image',
    children: <ImagePopup card={props.card}/>
  };

  return (
    <li className="card">
      <img className="card__image" src={link} alt={name} 
        onClick={() => props.onImageClick(imageComponent)} />
        
      <button
        aria-label="Eliminar tarjeta"
        className="card__delete-button"
        type="button"
      ></button>
      <div className="card__description">
        <h2 className="card__title">{name}</h2>
        <button
          aria-label="Botón Me gusta"
          className="card__like-button"
          type="button"
        ></button>
      </div>
    </li>
  )
}