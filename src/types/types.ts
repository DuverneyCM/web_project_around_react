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