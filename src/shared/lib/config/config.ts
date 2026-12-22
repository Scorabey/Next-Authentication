import { AxiosRequestConfig } from "axios"

type IMode = "onTouched" | "all" | "onBlur" | "onSubmit" | "onChange"

export const BASE_URL = `${process.env.NEXT_PUBLIC_API_PROTOCOL}://${process.env.NEXT_PUBLIC_API_DOMAIN}:${process.env.NEXT_PUBLIC_API_PORT}`
export const INPUT_MODE: IMode = "onSubmit"
export const TOAST_TIMEOUT = 3 * 1000
export const MINUTE = 60 * 1000
export const BASE_CONFIG: AxiosRequestConfig = { baseURL: BASE_URL, withCredentials: true }
