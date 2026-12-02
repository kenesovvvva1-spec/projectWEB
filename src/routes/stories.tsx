import { createFileRoute } from '@tanstack/react-router';
import { StoriesScreen } from '@/features/heritage/screens';
import { pageHead } from '@/features/heritage/metadata';
export const Route = createFileRoute('/stories')({
head:()=>pageHead('Stories and Legends','Read historical essays, cultural traditions, and clearly labelled folklore from Kazakhstan.'),
component:StoriesScreen,
});
