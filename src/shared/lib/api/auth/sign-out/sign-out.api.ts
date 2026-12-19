import { BASE_CONFIG, ISignOut } from "@/shared"
import axios, { AxiosInstance, AxiosRequestConfig } from "axios"


export class SignOutApi
  implements ISignOut {
  private readonly http: AxiosInstance
  private readonly url: string

  constructor(
    config?: AxiosRequestConfig
  ) {
    this.url = "/auth/sign-out"
    this.http = axios.create({
      ...BASE_CONFIG,
      ...config
    })
  }

  async signOut(): Promise<void> {
    await this.http.post(this.url)
  }
}
