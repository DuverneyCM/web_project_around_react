import { useState, useContext } from 'react'; 
import CurrentUserContext from '../../../../contexts/CurrentUserContext'; 

export default function EditProfile() {
  const { currentUser, handleUpdateUser } = useContext(CurrentUserContext);
  const [title, setTitle] = useState(currentUser?.name || '');
  const [description, setDescription] = useState(currentUser?.about || '');

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    handleUpdateUser({ title: title, description: description });
  };

  return (
    <form className="popup__form" onSubmit={handleSubmit}>
      <label className="popup__field" htmlFor="edit-profile-form__name">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)} 
          className="popup__input popup__input_type_name"
          id="edit-profile-form__name"
          name="title"
          placeholder="Nombre"
          type="text"
          minLength={2}
          maxLength={40}
          required
      /></label>
      <span className="popup__error" id="edit-profile-form__name-error"
        >Por favor, rellena este campo
      </span>
      <label className="popup__field" htmlFor="edit-profile-form__description">
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)} 
          className="popup__input popup__input_type_description"
          id="edit-profile-form__description"
          name="description"
          placeholder="Acerca de mí"
          type="text"
          minLength={2}
          maxLength={200}
          required
      /></label>
      <span className="popup__error" id="edit-profile-form__description-error"
        >Por favor, introduce una dirección web
      </span>
      <button className="button popup__button" type="submit">Guardar</button>
    </form>
  )
}

