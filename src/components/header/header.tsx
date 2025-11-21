import { Link } from '@tanstack/react-router'

import { useState } from 'react'
import { Menu, ShoppingCart, User } from 'lucide-react'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { HeaderAside } from './header-aside'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <header className="fixed w-full bg-white dark:bg-gray-900 z-10">
        <div className="container mx-auto p-4 flex items-center">
          <Button
            variant="ghost"
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="size-5" />
          </Button>
          <h1 className="ml-4 text-xl font-semibold">
            <Link to="/">
              <h1> GamingPlatform</h1>
            </Link>
          </h1>

          <div className="flex w-full justify-center">
            <Input className="w-1/2 hidden md:block" placeholder="Search..." />
          </div>

          <div className="flex gap-2 items-end">
            <Button variant="ghost" size="icon" className="h-12 w-12">
              <ShoppingCart className="size-5" />
            </Button>

            <Button variant="ghost" size="icon" className="h-12 w-12">
              <User className="size-5" />
            </Button>
          </div>
        </div>
        {/* Sub Header */}

        <div className="flex h-12 items-center p-2 gap-2 shadow-lg">
          <div className="container mx-auto">
            <Link to={'/games'}>
              <Button variant="ghost">Games</Button>
            </Link>

            <Link to={'/games'}>
              <Button variant="ghost">Consoles</Button>
            </Link>

            <Link to={'/games'}>
              <Button variant="ghost">Accessories</Button>
            </Link>

            <Link to={'/games'}>
              <Button variant="ghost">Best Sellers</Button>
            </Link>
          </div>
        </div>
      </header>

      <HeaderAside isOpen={isOpen} setIsOpen={setIsOpen} />
    </>
  )
}
