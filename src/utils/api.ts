import type { CardData, UserData, HttpMethod } from "../types/types.js";

export interface apiOptions {
  baseUrl: string;
  headers: {
    authorization: string;
    "Content-Type": string;
  };
}

export class Api {
	private baseUrl: string;
  private headers: { authorization: string; "Content-Type": string };
  constructor(options: apiOptions) {
    this.baseUrl = options.baseUrl;
    this.headers = options.headers;
  }

  async HTTPRequest<T>(endpoint: string, method: HttpMethod, body?: unknown): Promise<T> {
    const options: RequestInit = { method, headers: this.headers };
    if (body !== undefined) {
      options.body = JSON.stringify(body);
    }
    const res = await fetch(`${this.baseUrl}${endpoint}`, options);
    if (!res.ok) {
      throw new Error(`Error: ${res.status}`);
    }
    return (await res.json()) as T;
  }
  getAllCards(): Promise<CardData[]> {
    return this.HTTPRequest<CardData[]>("/cards", "GET");
  }
  getMyUserInfo(): Promise<UserData> {
    return this.HTTPRequest<UserData>("/users/me", "GET");
  }
  setMyUserInfo(data: { name: string; about: string }): Promise<UserData> {
    return this.HTTPRequest<UserData>("/users/me", "PATCH", data);
  }
  setMyAvatar(data: { avatar: string }): Promise<UserData> {
    return this.HTTPRequest<UserData>("/users/me/avatar", "PATCH", data);
  }
  addCard(data: Pick<CardData, "name" | "link">): Promise<CardData> {
    return this.HTTPRequest<CardData>("/cards", "POST", data);
  }
  removeCard(cardId: string): Promise<CardData> {
    return this.HTTPRequest<CardData>(`/cards/${cardId}`, "DELETE");
  }
  toggleLikedCard(cardId: string, isLiked: boolean): Promise<CardData> {
    const method: HttpMethod = isLiked ? "DELETE" : "PUT";
    return this.HTTPRequest<CardData>(`/cards/${cardId}/likes`, method);
  }

}

const tokenApi = "ec11ff81-b061-43b7-92de-f505e22826c4";
export const api = new Api({
  baseUrl: "https://around-api.es.tripleten-services.com/v1",
  headers: {
    authorization: tokenApi,
    "Content-Type": "application/json"
  }
});