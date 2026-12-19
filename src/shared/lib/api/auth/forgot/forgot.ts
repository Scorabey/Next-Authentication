import axios, { AxiosInstance, AxiosRequestConfig } from "axios"
import { ForgotDto, IForgotApi, BASE_CONFIG } from "@/shared"

export class ForgotApi
  implements IForgotApi {
  private readonly http: AxiosInstance
  private readonly url: string

  constructor(
    config?: AxiosRequestConfig
  ) {
    this.url = "/auth/password/forgot"
    this.http = axios.create({
      ...BASE_CONFIG,
      ...config
    })
  }

  forgot({ email }: ForgotDto) {
    return this.http.post(this.url, { email })
  }
}
