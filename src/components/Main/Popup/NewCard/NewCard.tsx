export default function NewCard() { 
  return (
  <form className="popup__form" id="new-card-form" noValidate>
    <label className="popup__field" htmlFor="new-card-form__place-name">
      <input
        className="popup__input popup__input_type_card-name"
        id="new-card-form__place-name"
        name="name"
        placeholder="Título"
        type="text"
        minLength={2}
        maxLength={30}
        required
    /></label>
    <span
      className="popup__error"
      id="new-card-form__place-name-error"
    ></span>
    <label className="popup__field" htmlFor="new-card-form__link">
      <input
        className="popup__input popup__input_type_url"
        id="new-card-form__link"
        name="link"
        placeholder="Enlace a la imagen"
        type="url"
        required
    /></label>
    <span className="popup__error" id="new-card-form__link-error"></span>
    <button className="button popup__button" type="submit">Crear</button>
  </form>
  )
}

