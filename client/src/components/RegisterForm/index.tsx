import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import axios from 'axios'

const registerSchema = yup.object({
  firstName: yup
    .string()
    .min(2, 'Мінімум 2 символи')
    .required("Ім'я обов'язкове"),
  lastName: yup
    .string()
    .min(2, 'Мінімум 2 символи')
    .required("Прізвище обов'язкове"),
  email: yup
    .string()
    .email('Невірний формат email')
    .required("Email обов'язковий"),
  password: yup
    .string()
    .min(6, 'Мінімум 6 символів')
    .required("Пароль обов'язковий"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], 'Паролі не збігаються')
    .required('Підтвердіть пароль'),
})

export type RegisterFormValues = yup.InferType<typeof registerSchema>

const http = axios.create({
  baseURL: 'http://localhost:3000/api/',
  params: {},
  withCredentials: true,
})

export const RegisterForm = () => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: yupResolver(registerSchema),
    mode: 'onTouched',
  })

  const handleRegister = async (data: RegisterFormValues) => {
    try {
      await http.post('auth/register', data)
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message ?? 'Помилка реєстрації'
        setError('root', { message })
      }
    }
  }

  const fields: {
    id: keyof RegisterFormValues
    label: string
    type: string
    placeholder: string
  }[] = [
    { id: 'firstName', label: "Ім'я", type: 'text', placeholder: 'Іван' },
    {
      id: 'lastName',
      label: 'Прізвище',
      type: 'text',
      placeholder: 'Петренко',
    },
    {
      id: 'email',
      label: 'Email',
      type: 'email',
      placeholder: 'name@example.com',
    },
    {
      id: 'password',
      label: 'Пароль',
      type: 'password',
      placeholder: '••••••••',
    },
    {
      id: 'confirmPassword',
      label: 'Підтвердити пароль',
      type: 'password',
      placeholder: '••••••••',
    },
  ]

  return (
    <form
      onSubmit={handleSubmit(handleRegister)}
      className="space-y-4 mt-2"
      noValidate
    >
      {fields.map(({ id, label, type, placeholder }) => (
        <div
          key={id}
          className="space-y-2"
        >
          <Label htmlFor={id}>{label}</Label>
          <Input
            id={id}
            type={type}
            placeholder={placeholder}
            {...register(id)}
            aria-invalid={!!errors[id]}
            className={
              errors[id] ? 'border-red-500 focus-visible:ring-red-500/30' : ''
            }
          />
          {errors[id] && (
            <p className="text-xs text-red-500">{errors[id]?.message}</p>
          )}
        </div>
      ))}

      {errors.root && (
        <p className="text-xs text-red-500 text-center">
          {errors.root.message}
        </p>
      )}

      <Button
        type="submit"
        className="w-full"
        disabled={isSubmitting}
      >
        Зареєструватися
      </Button>
    </form>
  )
}
