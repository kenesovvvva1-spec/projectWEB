import { createFileRoute } from '@tanstack/react-router';
import { CollectionScreen } from '@/features/heritage/screens';
import { pageHead } from '@/features/heritage/metadata';
export const Route = createFileRoute('/collection')({
head:()=>pageHead('My Heritage Collection','Revisit your personal discoveries, bookmarked stories, and collected cultural artifacts.'),
component:CollectionScreen,
});
