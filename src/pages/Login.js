import Logo from '../components/Logo';
import { Link } from 'react-router-dom';

const Login = () => {
  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-forte shadow-forte p-8">
        <div className="flex flex-col items-center mb-8">
          <Logo size="lg" />
          <h1 className="mt-4 text-2xl font-bold text-forte-primary-700">Iniciar sesión</h1>
          <p className="mt-1 text-sm text-slate-500">Accede a tu cuenta para continuar</p>
        </div>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-700">Correo electrónico</label>
            <input
              id="email"
              type="email"
              required
              className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-forte-secondary-500 focus:border-forte-secondary-500"
              placeholder="tu@correo.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-slate-700">Contraseña</label>
            <input
              id="password"
              type="password"
              required
              className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-forte-secondary-500 focus:border-forte-secondary-500"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-forte-primary-600 hover:bg-forte-primary-700 text-white font-semibold py-2.5 rounded-lg transition-colors"
          >
            Entrar
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-600">
          ¿No tienes cuenta?{' '}
          <Link to="/registro" className="text-forte-secondary-600 hover:text-forte-secondary-700 font-medium">Crea una aquí</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;


