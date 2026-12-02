import { createFileRoute } from '@tanstack/react-router';
import { LibraryScreen } from '@/features/heritage/screens';
import { pageHead } from '@/features/heritage/metadata';
export const Route = createFileRoute('/library')({
head:()=>pageHead('Heritage Library','Explore twelve curated places and eight cultural artifacts from Kazakhstan.'),
component:LibraryScreen,
});
