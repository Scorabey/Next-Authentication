import axios, { AxiosInstance, AxiosRequestConfig } from "axios"
import { BASE_CONFIG, IResetApi, ResetDto } from "@/shared"

export class ResetApi
  implements IResetApi {
  private readonly http: AxiosInstance
  private readonly url: string

  constructor(
    config?: AxiosRequestConfig
  ) {
    this.url = "/auth/password/reset"
    this.http = axios.create({
      ...BASE_CONFIG,
      ...config
    })
  }

  reset({ password, token }: Omit<ResetDto, "confirm">) {
    return this.http.post(this.url, { password, token })
  }
}
