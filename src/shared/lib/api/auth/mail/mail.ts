import axios, { AxiosInstance, AxiosRequestConfig } from "axios"
import { BASE_CONFIG, IMailApi, MailDto } from "@/shared"

export class MailApi
  implements IMailApi {
  private readonly http: AxiosInstance
  private readonly url: string

  constructor(
    config?: AxiosRequestConfig
  ) {
    this.url = "/auth/email"
    this.http = axios.create({
      ...BASE_CONFIG,
      ...config
    })
  }

  verify({ token }: MailDto): Promise<unknown> {
    return this.http.post(`${this.url}/verify`, { token })
  }
  verification(): Promise<unknown> {
    return this.http.post(`${this.url}/verification`)
  }
}
