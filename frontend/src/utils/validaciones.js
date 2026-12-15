// Reglas de validación para react-hook-form, compartidas por todos los formularios.
// Coinciden con las del backend (backend/src/utils/validaciones.js).
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PASSWORD_MIN = 8;

export const reglas = {
  // campo: 'nombre', 'apellido', etc. (se usa en el mensaje)
  texto: (campo) => ({
    required: `Ingresa tu ${campo}.`,
    validate: (valor) => valor.trim().length >= 2 || `Ingresa un ${campo} válido.`,
  }),

  cedula: {
    required: 'Ingresa tu cédula.',
    pattern: { value: /^\d{10}$/, message: 'La cédula debe tener 10 dígitos.' },
  },

  email: {
    required: 'Ingresa tu correo electrónico.',
    pattern: { value: EMAIL_REGEX, message: 'Ingresa un correo electrónico válido.' },
  },

  // Para crear o cambiar una contraseña. En el login solo se exige que no esté vacía.
  password: {
    required: 'Crea una contraseña.',
    minLength: {
      value: PASSWORD_MIN,
      message: `Usa al menos ${PASSWORD_MIN} caracteres.`,
    },
  },

  // campoPassword: nombre del campo con la contraseña original (por defecto 'password')
  confirmar: (campoPassword = 'password') => ({
    required: 'Confirma tu contraseña.',
    validate: (valor, valores) =>
      valor === valores[campoPassword] || 'Las contraseñas no coinciden.',
  }),
};