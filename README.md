# ClimaApp — Módulo 7: Usuarios, Login y Estado Global

App de clima con sistema de autenticación, Vuex y Vue Router.

## Sistema de usuarios

Cada usuario guarda:
- **Nombre y correo**
- **Preferencias**: unidad de temperatura (°C / °F) y tema (claro/oscuro)
- **Ciudades favoritas**: lista personalizada por usuario

## Rutas

| Ruta         | Tipo     | Descripción                              |
|--------------|----------|------------------------------------------|
| `/`          | Pública  | Buscador de clima                        |
| `/login`     | Pública  | Formulario de inicio de sesión           |
| `/registro`  | Pública  | Formulario de registro de cuenta         |
| `/favoritos` | Privada  | Lista de ciudades favoritas del usuario  |
| `/perfil`    | Privada  | Preferencias personalizadas del usuario  |

## Credenciales de prueba

| Usuario       | Email                  | Contraseña |
|---------------|------------------------|------------|
| María (°C)    | maria@ejemplo.com      | 1234       |
| Carlos (°F)   | carlos@ejemplo.com     | 1234       |
| Ana           | ana@ejemplo.com        | 1234       |

## Instalación y uso

```bash
npm install
npm run dev
# Abre http://localhost:5173
```

## Repositorio

https://github.com/tu-usuario/clima-app ← *actualizar con tu repo*

## Tecnologías

- Vue 3, Vuex 4, Vue Router 4
- Vite (bundler)
- API de clima simulada (mock)
- localStorage para persistir sesión
