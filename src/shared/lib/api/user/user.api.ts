import axios, { AxiosInstance, AxiosRequestConfig } from "axios"
import { IUserApi, IUser, BASE_CONFIG } from "@/shared"

export class UserApi
  implements IUserApi {
  private readonly http: AxiosInstance
  private readonly url: string

  constructor(
    config?: AxiosRequestConfig
  ) {
    this.url = "/me"
    this.http = axios.create({
      ...BASE_CONFIG,
      ...config
    })
  }

  async me(cookies?: string): Promise<IUser | null> {
    try {
      const res = await this.http.get<IUser>(this.url, {
        headers: cookies ? { Cookie: cookies } : undefined
      })
      return res.data
    } catch (e) {
      if (axios.isAxiosError(e) && e.response?.status === 401) return null;
      throw e;
    }
  }
}
