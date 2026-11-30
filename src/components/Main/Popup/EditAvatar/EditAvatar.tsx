import { useRef, useContext } from 'react';
import CurrentUserContext from '../../../../contexts/CurrentUserContext';


export default function EditAvatar() {
  const { handleUpdateAvatar } = useContext(CurrentUserContext);
  const avatarRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (avatarRef.current) {
      handleUpdateAvatar({ avatar: avatarRef.current.value });
    }
  };
 
  return (
    <form className="popup__form" onSubmit={handleSubmit}>
      <label className="popup__field" htmlFor="change-avatar-form__avatar">
        <input
          ref={avatarRef}
          className="popup__input popup__input_type_url"
          id="change-avatar-form__avatar"
          name="avatar"
          placeholder="Enlace a la imagen"
          type="url"
          required
        />
      </label>
      <span
        className="popup__error"
        id="change-avatar-form__avatar-error"
      ></span>
      <button className="button popup__button" type="submit">Si</button>
    </form>
  )
}