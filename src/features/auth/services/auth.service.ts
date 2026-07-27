class AuthService {
     async signin(data: SigninPayload): Promise<AuthState> {

    try {
      const response = await api.post(EndpointsEnum.signin, data, {
      });
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError) {
        return Promise.reject(error?.response?.data);
      } else {
        return Promise.reject(error);
      }
    }
  }
}

export const authService = new AuthService();