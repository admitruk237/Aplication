import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const loginSchema = yup.object({
  email: yup
    .string()
    .email('Невірний формат email')
    .required("Email обов'язковий"),
  password: yup
    .string()
    .min(6, 'Мінімум 6 символів')
    .required("Пароль обов'язковий"),
})

export type LoginFormValues = yup.InferType<typeof loginSchema>

type Props = {
  onSubmit: (data: LoginFormValues) => void
}

export const LoginForm = ({ onSubmit }: Props) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: yupResolver(loginSchema),
    mode: 'onTouched',
  })

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 mt-2"
      noValidate
    >
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="name@example.com"
          {...register('email')}
          aria-invalid={!!errors.email}
          className={
            errors.email ? 'border-red-500 focus-visible:ring-red-500/30' : ''
          }
        />
        {errors.email && (
          <p className="text-xs text-red-500">{errors.email.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">Пароль</Label>
        <Input
          id="password"
          type="password"
          placeholder="••••••••"
          {...register('password')}
          aria-invalid={!!errors.password}
          className={
            errors.password
              ? 'border-red-500 focus-visible:ring-red-500/30'
              : ''
          }
        />
        {errors.password && (
          <p className="text-xs text-red-500">{errors.password.message}</p>
        )}
      </div>

      <Button
        type="submit"
        className="w-full"
        disabled={isSubmitting}
      >
        Увійти
      </Button>
    </form>
  )
}
