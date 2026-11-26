import './App.css'

function App() {

  return (
    <>
      <div className="page__content">
        <header className="header page__section">
          <img
            alt="Logotipo Around The U.S."
            className="logo header__logo"
            src="./images/logo.svg"
          />
        </header>
        <main className="content">
          <section className="profile page__section">
            <div className="profile__image-container">
              <img
                className="profile__image"
                src="./images/avatar.jpg"
                alt="Avatar"
              />
            </div>
            <div className="profile__info">
              <h1 className="profile__title">Jacques Cousteau</h1>
              <button
                aria-label="Editar perfil"
                className="profile__edit-button"
                type="button"
              ></button>
              <p className="profile__description">Explorador</p>
            </div>
            <button
              aria-label="Agregar tarjeta"
              className="profile__add-button"
              type="button"
            ></button>
          </section>
          <section className="cards page__section">
            <ul className="cards__list">
              <template id="card-template">
                <li className="card">
                  <img className="card__image" src="" alt="" />
                  <button
                    aria-label="Eliminar tarjeta"
                    className="card__delete-button"
                    type="button"
                  ></button>
                  <div className="card__description">
                    <h2 className="card__title">Card Title</h2>
                    <button
                      aria-label="Botón Me gusta"
                      className="card__like-button"
                      type="button"
                    ></button>
                  </div>
                </li>
              </template>
            </ul>
          </section>
        </main>
        <footer className="footer page__section">
          <p className="footer__copyright">© 2025 Around The U.S.</p>
        </footer>
        <div className="popup" id="edit-popup">
          <div className="popup__content">
            <button
              aria-label="Cerrar ventana emergente"
              className="popup__close"
              type="button"
            ></button>
            <h3 className="popup__title">Editar perfil</h3>
            <form className="popup__form" id="edit-profile-form" noValidate>
              <label className="popup__field" htmlFor="edit-profile-form__name">
                <input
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
                >Por favor, rellena este campo</span
              >
              <label className="popup__field" htmlFor="edit-profile-form__description">
                <input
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
                >Por favor, introduce una dirección web</span
              >
              <button className="button popup__button" type="submit">Guardar</button>
            </form>
          </div>
        </div>
        <div className="popup" id="new-card-popup">
          <div className="popup__content">
            <button
              aria-label="Cerrar ventana emergente"
              className="popup__close"
              type="button"
            ></button>
            <h3 className="popup__title">Nuevo lugar</h3>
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
          </div>
        </div>
        <div className="popup" id="image-popup">
          <div className="popup__content popup__content_content_image">
            <button
              aria-label="Cerrar ventana emergente"
              className="popup__close"
              type="button"
            ></button>
            <img alt="" className="popup__image" src="#" />
            <p className="popup__caption"></p>
          </div>
        </div>
        <div className="popup" id="confirmation-popup">
          <div className="popup__content">
            <button
              aria-label="Cerrar ventana emergente"
              className="popup__close"
              type="button"
            ></button>
            <h3 className="popup__title">¿Estás seguro?</h3>
            <button className="button popup__button" type="button">Si</button>
          </div>
        </div>
        <div className="popup" id="change-avatar-popup">
          <div className="popup__content">
            <button
              aria-label="Cerrar ventana emergente"
              className="popup__close"
              type="button"
            ></button>
            <h3 className="popup__title">Cambiar foto de perfil</h3>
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
          </div>
        </div>
      </div>
    </>
  )
}

export default App
