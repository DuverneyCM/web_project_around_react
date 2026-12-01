import Header from './Header/Header'
import Main from './Main/Main'
import Footer from './Footer/Footer'

import { useCallback, useEffect, useState } from 'react';
import CurrentUserContext from '../contexts/CurrentUserContext';
import type { PopupConfig } from '../interfaces/ModalData.ts';
import type {UserData, ProfileFormValues, AvatarFormValues } from '../interfaces/UserData.ts';
import type {CardData, CardFormValues} from '../interfaces/CardData.ts';

import api from '../utils/api.ts';

function App() {
  const [currentUser, setCurrentUser] = useState<UserData | null>(null);
  const [cards, setCards] = useState<CardData[]>([]);
  const [popup, setPopup] = useState<PopupConfig | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const [userData, initialCards] = await Promise.all([
          api.getUserInfo(),
          api.getInitialCards()
        ]);
        setCurrentUser(userData);
        setCards(initialCards);
      } catch (error) {
        console.error(error);
      }
    })();
  }, []);

  const handleOpenPopup = useCallback((popup: PopupConfig) => { 
    setPopup(popup); 
  }, []);
  const handleClosePopup = useCallback(() => { 
    setPopup(null); 
  }, []);
  const handleCardLike = useCallback(async (card: CardData) => {
    const isLiked = card.isLiked;
    try {
      const newCard = await api.toggleLikedCard(card._id, isLiked);
      setCards((state) => state.map((c) => c._id === card._id ? newCard : c));
    } catch (error) {
      console.error(error);
    }
  }, []);
  const handleCardDelete = useCallback(async (card: CardData) => {
    try {
      await api.removeCard(card._id);
      setCards((state) => state.filter((c) => c._id !== card._id));
      handleClosePopup();
    } catch (error) {
      console.error(error);
    }
  }, [handleClosePopup]);
  const handleUpdateUser = async (data: ProfileFormValues) => {
    try {
      const userData = await api.setUserInfo({name: data.title, about: data.description})
      setCurrentUser(userData);
      handleClosePopup();
    } catch (error) {
      console.error(error);
    }
  }
  const handleUpdateAvatar = async (data: AvatarFormValues) => {
    try {
      const avatar = await api.setAvatar(data)
      setCurrentUser(avatar);
      handleClosePopup();
    } catch (error) {
      console.error(error);
    }
  }
  const handleAddPlaceSubmit = async (data: CardFormValues) => {
    try {
      const newCard = await api.addCard(data)
      setCards((state) => [newCard, ...state]);
      handleClosePopup();
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <>
      <CurrentUserContext.Provider value={{ currentUser, handleUpdateUser, handleUpdateAvatar, handleAddPlaceSubmit }}>
        <div className="page__content">
          <Header />
          <Main
            cards={cards}
            handleOpenPopup={handleOpenPopup}
            handleClosePopup={handleClosePopup}
            popup={popup}
            handleCardLike={handleCardLike}
            handleCardDelete={handleCardDelete}
          />
          <Footer />
        </div>
      </CurrentUserContext.Provider>
    </>
  )
}

export default App
