import axios, { AxiosInstance, AxiosRequestConfig } from "axios"
import { ISignUpApi, SignUpDto, IUser, BASE_CONFIG } from "@/shared"

export class SignUpApi
  implements ISignUpApi {
  private readonly http: AxiosInstance
  private readonly url: string

  constructor(
    config?: AxiosRequestConfig
  ) {
    this.url = "/auth/sign-up"
    this.http = axios.create({
      ...BASE_CONFIG,
      ...config
    })
  }

  signUp({ email, password }: Omit<SignUpDto, "confirm">): Promise<IUser> {
    return this.http.post(this.url, { email, password })
  }
}
