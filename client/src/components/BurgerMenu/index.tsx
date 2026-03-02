import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { NAV_LINKS } from '@/constants/header/navLinsk'
import { cn } from '@/lib/utils'

type Props = {
  isAuthenticated: boolean
  setIsAuthenticated: (value: boolean) => void
}

export const BurgerMenu = ({ isAuthenticated, setIsAuthenticated }: Props) => {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  if (!isAuthenticated) return null

  return (
    <Sheet
      open={open}
      onOpenChange={setOpen}
    >
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="md:hidden text-gray-500"
        >
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>

      <SheetContent
        side="right"
        className="w-full p-6 flex flex-col"
      >
        <div className="flex items-center gap-3 pb-6 border-b border-gray-100">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold text-base">
            А
          </div>
          <span className="text-base font-medium text-gray-800">
            Користувач
          </span>
        </div>

        <nav className="flex flex-col gap-1 mt-4 flex-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={() => setOpen(false)}
              className={cn(
                'px-4 py-3 rounded-lg text-base font-medium transition-colors',
                location.pathname === link.href
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900',
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="pt-6 border-t border-gray-100">
          <Button
            variant="ghost"
            className="w-full justify-start text-red-500 hover:bg-red-50 hover:text-red-600"
            onClick={() => {
              setIsAuthenticated(false)
              setOpen(false)
            }}
          >
            Вийти
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
