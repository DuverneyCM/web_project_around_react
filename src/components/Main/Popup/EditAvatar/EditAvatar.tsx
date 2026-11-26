export default function EditAvatar() { 
  return (
    <form className="popup__form" id="change-avatar-form" noValidate>
      <label className="popup__field" htmlFor="change-avatar-form__avatar">
        <input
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