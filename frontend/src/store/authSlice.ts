import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface AuthState {
  user: any | null
  token: string | null
  isAuthenticated: boolean
}

const storedToken = localStorage.getItem('token')

// Decode JWT to restore user state on page refresh
function decodeToken(token: string | null): any | null {
  if (!token) return null
  try {
    const payload = JSON.parse(atob(token.split('.')[1]))
    return { email: payload.sub, role: payload.role, userId: payload.userId, firstName: payload.firstName }
  } catch {
    return null
  }
}

const initialState: AuthState = {
  user: decodeToken(storedToken),
  token: storedToken,
  isAuthenticated: !!storedToken,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (
      state,
      { payload: { user, token } }: PayloadAction<{ user: any; token: string }>
    ) => {
      state.user = user
      state.token = token
      state.isAuthenticated = true
      localStorage.setItem('token', token)
    },
    logout: (state) => {
      state.user = null
      state.token = null
      state.isAuthenticated = false
      localStorage.removeItem('token')
    },
  },
})

export const { setCredentials, logout } = authSlice.actions
export default authSlice.reducer

export const selectCurrentUser = (state: any) => state.auth.user
export const selectIsAuthenticated = (state: any) => state.auth.isAuthenticated
