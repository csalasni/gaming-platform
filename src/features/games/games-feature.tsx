import { ProductCard } from '@/components/product-card'
import { SelectPopover } from '@/components/select-popover'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'

import { useState } from 'react'
import { GamesFilter } from './games-filters'

const sortOptions = [
  {
    id: 1,
    name: 'Relevance',
  },
  {
    id: 2,
    name: 'Alphabetically',
  },
  {
    id: 3,
    name: 'Release date',
  },
  {
    id: 4,
    name: 'Lowest Price',
  },
  {
    id: 5,
    name: 'Highest Price',
  },
]

export function GamesFeature() {
  const [sortOption, setSortOption] = useState(sortOptions[0])
  const [discount, setDiscount] = useState<number[]>([100])

  return (
    <div className="flex p-6 gap-6 container mx-auto flex-wrap">
      <div className="w-full">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Games</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div className="flex flex-wrap w-full">
        <div className="w-full flex-1  lg:pr-8">
          <div className="flex w-full">
            <div className="w-full md:w-1/3">
              <p>Results: 5</p>
            </div>

            <div className="w-full md:w-2/3 justify-end flex items-center">
              Sort By
              <SelectPopover
                values={sortOptions}
                selected={sortOption}
                setValue={setSortOption}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 md:pt-8 gap-6">
            <ProductCard
              id={1}
              title="Crash Bandicoot"
              price={14.99}
              image="https://upload.wikimedia.org/wikipedia/en/4/44/Crash_Bandicoot_Cover.png"
            />

            <ProductCard
              id={2}
              title="Spyro Trilogy"
              price={14.99}
              image="https://upload.wikimedia.org/wikipedia/en/5/53/Spyro_the_Dragon.jpg"
            />

            <ProductCard
              id={1}
              title="Crash Bandicoot"
              price={14.99}
              image="https://upload.wikimedia.org/wikipedia/en/4/44/Crash_Bandicoot_Cover.png"
            />

            <ProductCard
              id={4}
              title="Crash Bandicoot"
              price={14.99}
              image="https://upload.wikimedia.org/wikipedia/en/4/44/Crash_Bandicoot_Cover.png"
            />

            <ProductCard
              id={5}
              title="Crash Bandicoot"
              price={14.99}
              image="https://upload.wikimedia.org/wikipedia/en/4/44/Crash_Bandicoot_Cover.png"
            />
          </div>
        </div>
        <div className="w-full lg:w-2/12">
          <GamesFilter priceSlider={discount} setPriceSlider={setDiscount} />
        </div>
      </div>
    </div>
  )
}
