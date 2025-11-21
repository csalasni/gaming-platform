import { GamesFeature } from '@/features/games/games-feature'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/games')({
  component: () => <GamesFeature />,
})
