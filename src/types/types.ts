export type selectorPopup = "#edit-popup" | "#new-card-popup" | "#image-popup" | "#confirmation-popup" | "#change-avatar-popup"
export type HttpMethod = "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
export type FormSubmitHandler<T> = (formValues: T) => void | Promise<void>;
export type callbackCardImageClick = (CardData:CardData) => void;
export type callbackSectionRenderer = (CardData:CardData) => HTMLElement;
export type callbackConfirm = (card: HTMLElement) => void | Promise<void>;
export interface ProfileFormValues {
  title: string;
  description: string;
}
export interface CardFormValues {
  name: string;
  link: string;
}
export interface AvatarFormValues {
  avatar: string;
}
export type ProfileInfoField = {
  selector: string;
  property: keyof ProfileFormValues;
};


export type PopupConfig = {
  title?: string;
  children: React.ReactNode;
  contentClassName?: string;
};

export interface CardData {
  _id: string;
  name: string;
  link: string;
  owner: string;
  createdAt: string;
  isLiked: boolean;
}
export interface UserData {
  _id: string;
  name: string;
  about: string;
  avatar: string;
};
export interface CurrentUserContextType {
  currentUser: UserData | null;
  handleUpdateUser: (data: ProfileFormValues) => Promise<void>;
  handleUpdateAvatar: (data: AvatarFormValues) => Promise<void>;
  handleAddPlaceSubmit: (data: CardFormValues) => Promise<void>;
};