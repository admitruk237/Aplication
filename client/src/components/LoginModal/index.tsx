import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { LoginForm } from '@/components/LoginForm'
import { RegisterForm } from '@/components/RegisterForm'

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess: () => void
}

type Mode = 'login' | 'register'

export const LoginModal = ({ open, onOpenChange, onSuccess }: Props) => {
  const [mode, setMode] = useState<Mode>('login')

  const handleLoginSubmit = () => {
    onSuccess()
    onOpenChange(false)
  }

  const handleOpenChange = (isOpen: boolean) => {
    onOpenChange(isOpen)
    if (!isOpen) setMode('login')
  }

  return (
    <Dialog
      open={open}
      onOpenChange={handleOpenChange}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            {mode === 'login' ? 'Вхід' : 'Реєстрація'}
          </DialogTitle>
          <DialogDescription className="text-sm text-gray-500">
            {mode === 'login'
              ? 'Увійдіть, щоб керувати подіями'
              : 'Створіть акаунт, щоб почати'}
          </DialogDescription>
        </DialogHeader>

        {mode === 'login' ? (
          <LoginForm onSubmit={handleLoginSubmit} />
        ) : (
          <RegisterForm />
        )}

        <div className="text-center text-sm text-gray-500 mt-2">
          {mode === 'login' ? (
            <>
              Немає акаунту?{' '}
              <button
                type="button"
                onClick={() => setMode('register')}
                className="text-blue-600 hover:underline font-medium cursor-pointer"
              >
                Зареєструватися
              </button>
            </>
          ) : (
            <>
              Вже є акаунт?{' '}
              <button
                type="button"
                onClick={() => setMode('login')}
                className="text-blue-600 hover:underline font-medium cursor-pointer"
              >
                Увійти
              </button>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
