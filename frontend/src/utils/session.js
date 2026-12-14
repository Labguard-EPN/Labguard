const TOKEN_KEY = 'token';
const USER_KEY = 'labguard_user';

const EMPTY_USER = {
  nombre: '',
  apellido: '',
  cedula: '',
  email: '',
  rol: '',
  estado: '',
  fechaRegistro: '',
};

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function isAuthenticated() {
  return Boolean(getToken());
}

export function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export function getSessionUser() {
  const raw = localStorage.getItem(USER_KEY);
  if (raw) {
    try {
      return { ...EMPTY_USER, ...JSON.parse(raw) };
    } catch {
      return { ...EMPTY_USER };
    }
  }
  return { ...EMPTY_USER };
}

export function saveSessionUser(user) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}
