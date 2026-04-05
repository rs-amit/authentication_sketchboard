import {
  signupUser,
  loginUser,
  refreshUserToken
} from "../services/auth.service.js"

export const signup = async (req, res) => {

  const result = await signupUser(req.body)

  res.status(201).json(result)

}

export const login = async (req, res) => {

  const result = await loginUser(req.body)

  res.json(result)

}

export const refreshToken = async (req, res) => {

  const { refreshToken } = req.body

  const result = await refreshUserToken(refreshToken)

  res.json(result)

}