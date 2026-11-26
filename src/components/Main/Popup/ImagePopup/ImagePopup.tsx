import type { CardData } from '../../../../types/types.ts';

type CardProps = { card: CardData };

export default function ImagePopup(props: CardProps) { 
  const { name, link } = props.card;
  return (
    <>
      <img alt={name} className="popup__image" src={link} />
      <p className="popup__caption">{name}</p>
    </>
  )
}