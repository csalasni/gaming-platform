import { Checkbox } from '@/components/ui/checkbox'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { Slider } from '@/components/ui/slider'
import { ChevronDown } from 'lucide-react'

const defaultPrice = [60]

interface GamesFilterProps {
  priceSlider: number[]
  setPriceSlider: (value: number[]) => void
}

export function GamesFilter({ priceSlider, setPriceSlider }: GamesFilterProps) {
  return (
    <div className="flex flex-col">
      <div>
        Price Slider
        <Slider
          value={priceSlider}
          onValueChange={(value) => setPriceSlider(value)}
          defaultValue={defaultPrice}
          max={100}
          step={5}
          className="pt-2"
        />
        <div className="flex justify-center p-4">
          {priceSlider?.[0] === 0 ? 'Free' : `Under $${priceSlider}`}
        </div>
      </div>

      <Collapsible>
        <CollapsibleTrigger className="w-full flex">
          <div className="text-left">Genres</div>

          <div className="flex justify-end w-full">
            <ChevronDown />
          </div>
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-2 flex flex-col gap-2">
          <div className="flex gap-2">
            <Checkbox id="platformer" /> Platformer
          </div>

          <div className="flex gap-2">
            <Checkbox id="action" /> Action
          </div>

          <div className="flex gap-2">
            <Checkbox id="adventures" /> Adventures
          </div>

          <div className="flex gap-2">
            <Checkbox id="multiplayer" /> Multiplayer
          </div>

          <div className="flex gap-2">
            <Checkbox id="roguelike" /> Roguelike
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}
