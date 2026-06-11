'use client'

import Image from 'next/image'
import Icon from './Icon'

export function LoginScreen({ username, password, error, onChange, onSubmit }: any) {
  return (
    <main className="login-screen">
      <div className="login-card">
        <h1>LOGIN</h1>
        <div className="login-brand">
          <Image src="/tessera-logo.png" alt="Tessera logo" width={124} height={124} unoptimized />
        </div>

        <form className="login-form" onSubmit={onSubmit} suppressHydrationWarning>
          <label className="login-field">
            <span>Username</span>
            <input
              type="text"
              value={username}
              onChange={(event) => onChange('username', event.target.value)}
              autoComplete="username"
              suppressHydrationWarning
            />
          </label>

          <label className="login-field">
            <span>Password</span>
            <input
              type="password"
              value={password}
              onChange={(event) => onChange('password', event.target.value)}
              autoComplete="current-password"
              suppressHydrationWarning
            />
          </label>

          {error ? <p className="login-error">{error}</p> : null}

          <button type="submit" className="login-submit" suppressHydrationWarning>
            Sign in
          </button>
        </form>
      </div>
    </main>
  )
}

export default function LoginModal({ username, password, error, onChange, onSubmit, onClose }: any) {
  return (
    <div className="login-modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="login-modal-shell"
        role="dialog"
        aria-modal="true"
        aria-label="Login Tessera"
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className="icon-button login-modal-close" onClick={onClose} aria-label="Tutup login">
          <Icon name="close" />
        </button>
        <LoginScreen
          username={username}
          password={password}
          error={error}
          onChange={onChange}
          onSubmit={onSubmit}
        />
      </div>
    </div>
  )
}
