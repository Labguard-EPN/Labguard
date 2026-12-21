import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import * as servicio from '../../api/usuarios.service';
import { mensajeDeError } from '../../api/auth.service';
import { reglas } from '../../utils/validaciones';
import { getSessionUser } from '../../utils/session';
import '../../styles/admin.css';

const ROLES = ['estudiante', 'docente', 'administrador'];
const CAMPOS = [
  ['nombre', 'Nombre', reglas.texto('nombre')],
  ['apellido', 'Apellido', reglas.texto('apellido')],
  ['cedula', 'Cédula', reglas.cedula],
  ['email', 'Correo electrónico', reglas.email],
];

// Sirve para registrar (sin usuario) y para editar (con usuario)
function Formulario({ usuario, onGuardar, onCerrar }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    defaultValues: usuario || { rol: 'estudiante' },
  });

  const enviar = ({ nombre, apellido, cedula, email, rol, password }) =>
    onGuardar({ nombre: nombre.trim(), apellido: apellido.trim(), cedula, email: email.trim(), rol, ...(!usuario && { password }) });

  return (
    <form className="admin-form" onSubmit={handleSubmit(enviar)} noValidate>
      {[...CAMPOS, ...(usuario ? [] : [['password', 'Contraseña', reglas.password]])].map(([name, label, regla]) => (
        <label key={name}>
          {label}
          <input type={name === 'password' ? 'password' : 'text'} {...register(name, regla)} />
          {errors[name] && <small>{errors[name].message}</small>}
        </label>
      ))}
      <label>
        Rol
        <select {...register('rol')}>
          {ROLES.map((r) => <option key={r}>{r}</option>)}
        </select>
      </label>
      <div className="admin-actions">
        <button type="button" onClick={onCerrar}>Cancelar</button>
        <button type="submit" className="is-primary" disabled={isSubmitting}>
          {usuario ? 'Guardar cambios' : 'Registrar usuario'}
        </button>
      </div>
    </form>
  );
}

function AdminPage() {
  const sesion = getSessionUser();
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState('');
  const [rol, setRol] = useState('');
  const [modal, setModal] = useState(null); // { tipo: 'nuevo' | 'editar' | 'ver', usuario }
  const [aviso, setAviso] = useState('');

  const esAdmin = sesion.rol === 'administrador';
  const cargar = () =>
    servicio.listarUsuarios()
      .then(setUsuarios)
      .catch((e) => setAviso(mensajeDeError(e)))
      .finally(() => setCargando(false));

  useEffect(() => {
    if (esAdmin) cargar();
  }, [esAdmin]);

  if (!esAdmin) return <Navigate to="/dashboard" replace />;

  // Ejecuta una acción, muestra la respuesta y recarga la lista
  const ejecutar = async (accion) => {
    try {
      const { mensaje } = await accion();
      setAviso(mensaje);
      setModal(null);
      await cargar();
    } catch (e) {
      setAviso(mensajeDeError(e));
    }
  };

  const ver = async (id) => {
    try {
      setModal({ tipo: 'ver', usuario: await servicio.obtenerUsuario(id) });
    } catch (e) {
      setAviso(mensajeDeError(e));
    }
  };

  const alternarEstado = (u) => {
    const accion = u.activo ? 'desactivar' : 'activar';
    if (window.confirm(`¿Seguro que deseas ${accion} a ${u.nombre} ${u.apellido}?`)) {
      ejecutar(() => servicio.cambiarEstado(u._id, !u.activo));
    }
  };

  const abrir = (tipo, usuario) => { setAviso(''); setModal({ tipo, usuario }); };

  const q = busqueda.trim().toLowerCase();
  const visibles = usuarios.filter(
    (u) => (!rol || u.rol === rol) && `${u.nombre} ${u.apellido} ${u.cedula} ${u.email}`.toLowerCase().includes(q),
  );
  const resumen = [
    ['Usuarios', usuarios.length],
    ['Activos', usuarios.filter((u) => u.activo).length],
    ['Docentes', usuarios.filter((u) => u.rol === 'docente').length],
    ['Estudiantes', usuarios.filter((u) => u.rol === 'estudiante').length],
  ];

  return (
    <div className="admin-page">
      <div className="admin-stats">
        {resumen.map(([titulo, valor]) => (
          <div className="dash-card" key={titulo}><strong>{valor}</strong><span>{titulo}</span></div>
        ))}
      </div>

      <section className="dash-card admin-panel">
        <div className="admin-toolbar">
          <input type="search" placeholder="Nombre, cédula o correo" aria-label="Buscar usuario" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
          <select aria-label="Filtrar por rol" value={rol} onChange={(e) => setRol(e.target.value)}>
            <option value="">Todos los roles</option>
            {ROLES.map((r) => <option key={r}>{r}</option>)}
          </select>
          <button type="button" className="is-primary" onClick={() => abrir('nuevo')}>Registrar usuario</button>
        </div>

        {aviso && <p className="admin-aviso" role="status">{aviso}</p>}

        {cargando ? <p>Cargando usuarios...</p> : visibles.length === 0 ? <p>No hay usuarios para mostrar.</p> : (
          <div className="admin-table">
            <table>
              <thead><tr><th>Nombre</th><th>Cédula</th><th>Rol</th><th>Estado</th><th>Acciones</th></tr></thead>
              <tbody>
                {visibles.map((u) => (
                  <tr key={u._id}>
                    <td>{u.nombre} {u.apellido}<br /><small>{u.email}</small></td>
                    <td>{u.cedula}</td>
                    <td>{u.rol}</td>
                    <td>{u.activo ? 'Activo' : 'Inactivo'}</td>
                    <td className="admin-actions">
                      <button type="button" onClick={() => ver(u._id)}>Ver</button>
                      <button type="button" onClick={() => abrir('editar', u)}>Editar</button>
                      <button type="button" onClick={() => alternarEstado(u)}>{u.activo ? 'Desactivar' : 'Activar'}</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {modal && (
        <div className="admin-modal">
          <div role="dialog" aria-modal="true">
            <h2>{{ nuevo: 'Registrar usuario', editar: 'Editar usuario', ver: 'Detalles del usuario' }[modal.tipo]}</h2>
            {aviso && <p className="admin-aviso" role="alert">{aviso}</p>}
            {modal.tipo === 'ver' ? (
              <>
                <dl>
                  {[
                    ...CAMPOS.map(([k, label]) => [label, modal.usuario[k]]),
                    ['Rol', modal.usuario.rol],
                    ['Estado', modal.usuario.activo ? 'Activo' : 'Inactivo'],
                    ['Huella', modal.usuario.idHuella ?? 'Sin registrar'],
                    ['Fecha de registro', new Date(modal.usuario.createdAt).toLocaleDateString('es-EC')],
                  ].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                </dl>
                <div className="admin-actions"><button type="button" onClick={() => setModal(null)}>Cerrar</button></div>
              </>
            ) : (
              <Formulario
                usuario={modal.usuario}
                onCerrar={() => setModal(null)}
                onGuardar={(datos) => ejecutar(() => modal.usuario
                  ? servicio.actualizarUsuario(modal.usuario._id, datos)
                  : servicio.crearUsuario(datos))}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminPage;
