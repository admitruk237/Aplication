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

const registerSchema = loginSchema.shape({
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], 'Паролі не збігаються')
    .required('Підтвердіть пароль'),
})

type LoginFormValues = yup.InferType<typeof loginSchema>
type RegisterFormValues = yup.InferType<typeof registerSchema>
type FormValues = LoginFormValues | RegisterFormValues

type Props = {
  mode: 'login' | 'register'
  onSubmit: (data: FormValues) => void
}

export const LoginForm = ({ mode, onSubmit }: Props) => {
  const schema = mode === 'login' ? loginSchema : registerSchema

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: yupResolver(schema),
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

      {mode === 'register' && (
        <div className="space-y-2">
          <Label htmlFor="confirmPassword">Підтвердити пароль</Label>
          <Input
            id="confirmPassword"
            type="password"
            placeholder="••••••••"
            {...register('confirmPassword' as keyof FormValues)}
            aria-invalid={
              !!(errors as { confirmPassword?: { message?: string } })
                .confirmPassword
            }
            className={
              (errors as { confirmPassword?: { message?: string } })
                .confirmPassword
                ? 'border-red-500 focus-visible:ring-red-500/30'
                : ''
            }
          />
          {(errors as { confirmPassword?: { message?: string } })
            .confirmPassword && (
            <p className="text-xs text-red-500">
              {
                (errors as { confirmPassword?: { message?: string } })
                  .confirmPassword?.message
              }
            </p>
          )}
        </div>
      )}

      <Button
        type="submit"
        className="w-full"
        disabled={isSubmitting}
      >
        {mode === 'login' ? 'Увійти' : 'Зареєструватися'}
      </Button>
    </form>
  )
}
