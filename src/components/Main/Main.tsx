import avatar from '../../images/avatar.jpg';
import Popup from './Popup/Popup';
import EditProfile from './Popup/EditProfile/EditProfile.tsx'
import EditAvatar from './Popup/EditAvatar/EditAvatar.tsx'
import NewCard from './Popup/NewCard/NewCard.tsx'
import ImagePopup from './Popup/ImagePopup/ImagePopup.tsx'
import Card from './Card/Card.tsx';
import type { PopupConfig, CardData } from '../../types/types.ts';
import { useState } from 'react';

const cards: CardData[] = [
  { name: 'Valle de Yosemite',
    isLiked: false,
    _id: '5d1f0611d321eb4bdcd707dd',
    link: 'https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg',
    owner: '5d1f0611d321eb4bdcd707dd',
    createdAt: '2019-07-05T08:10:57.741Z',
  },
  { name: 'Lago Louise',
    isLiked: false,
    _id: '5d1f064ed321eb4bdcd707de',
    link: 'https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg',
    owner: '5d1f0611d321eb4bdcd707dd',
    createdAt: '2019-07-05T08:11:58.324Z',
  },
  { name: 'Montañas Calvas',
    isLiked: false,
    _id: '5d1f064ed321eb4bdcd707df',
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_bald-mountains.jpg",
    owner: '5d1f0611d321eb4bdcd707dd',
    createdAt: '2019-07-05T08:11:58.324Z',
  },
  { name: 'Latemar',
    isLiked: false,
    _id: '5d1f064ed321eb4bdcd707e0',
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_latemar.jpg",
    owner: '5d1f0611d321eb4bdcd707dd',
    createdAt: '2019-07-05T08:11:58.324Z',
  },
  { name: 'Parque Nacional de la Vanoise',
    isLiked: false,
    _id: '5d1f064ed321eb4bdcd707e1',
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_vanoise.jpg",
    owner: '5d1f0611d321eb4bdcd707dd',
    createdAt: '2019-07-05T08:11:58.324Z',
  },
  { name: 'Lago di Braies',
    isLiked: false,
    _id: '5d1f064ed321eb4bdcd707e2',
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lago.jpg",
    owner: '5d1f0611d321eb4bdcd707dd',
    createdAt: '2019-07-05T08:11:58.324Z',
  },
];

console.log(cards);


function Main() { 
  const [popup, setPopup] = useState<PopupConfig | null>(null); 
  const formEditProfileInfo: PopupConfig = { 
    title: 'Editar Perfil',
    children: <EditProfile />
  };
  const formUpdateAvatar: PopupConfig = { 
    title: 'Cambiar foto de perfil',
    children: <EditAvatar />
  };
  const formAddNewCard: PopupConfig = { 
    title: 'Nuevo lugar',
    children: <NewCard />
  };
  /*
  const confirmationDeleteCard: PopupConfig = { 
    title: 'Are you sure???',
    children: <></>
  }; //children: <ConfirmationPopup />,
  */


  function handleOpenPopup(popup: PopupConfig): void {
    setPopup(popup);
  }
  function handleClosePopup(): void {
    setPopup(null);
  }

  function handleImageClick(card: CardData): void {
    handleOpenPopup({ children: <ImagePopup card={card} /> });
  }

  return (
    <main className="content">
      <section className="profile page__section">
        <div className="profile__image-container">
          <img
            className="profile__image"
            src={avatar}
            alt="Avatar"
            onClick={() => handleOpenPopup(formUpdateAvatar)}
          />
        </div>
        <div className="profile__info">
          <h1 className="profile__title">Jacques Cousteau</h1>
          <button
            aria-label="Editar perfil"
            className="profile__edit-button"
            type="button"
            onClick={() => handleOpenPopup(formEditProfileInfo)}
          ></button>
          <p className="profile__description">Explorador</p>
        </div>
        <button
          aria-label="Agregar tarjeta"
          className="profile__add-button"
          type="button"
          onClick={() => handleOpenPopup(formAddNewCard)}
        ></button>
      </section>
      <section className="cards page__section">
        <ul className="cards__list">
          {cards.map((card) => (
            <Card key={card._id} card={card} onImageClick={handleImageClick} />
          ))}
        </ul>
      </section>
      {popup && (
        <Popup 
          onClose={handleClosePopup} 
          title={popup.title}
          isOpen={popup !== null}
        >
          {popup.children}
        </Popup>
      )}
    </main>
  )
}

export default Main