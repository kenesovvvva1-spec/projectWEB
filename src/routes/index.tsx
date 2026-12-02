import { createFileRoute } from '@tanstack/react-router';
import { HomeScreen } from '@/features/heritage/screens';
import { pageHead } from '@/features/heritage/metadata';
export const Route = createFileRoute('/')({
  head: () => pageHead('Discover the Roots', 'TAMYR is an interactive digital museum of Kazakhstan. Explore heritage places, cultural stories, artifacts, and your personal journey of discovery.'),
  component: HomeScreen,
});
