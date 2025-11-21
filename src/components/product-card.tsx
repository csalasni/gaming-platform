import { ShoppingBagIcon } from 'lucide-react'
import { StyledButton } from './button/button'

interface ProductCardProps {
  id: number
  title: string
  image: string
  price: number
}

export function ProductCard({ id, title, image, price }: ProductCardProps) {
  return (
    <div key={id} className="shadow-2xl w-full rounded">
      
      <img className="w-full h-80 object-cover rounded" src={image} />

      <div className="flex flex-wrap p-2 items-center">
        <p className="w-full wrap-break-word font-bold"> {title} </p>

        US $ {price}

        <div className="w-full pt-8">
          <StyledButton className='w-full'>
            <ShoppingBagIcon className='w-full' />
            Add to Cart
          </StyledButton>
        </div>
      </div>
    </div>
  )
}
