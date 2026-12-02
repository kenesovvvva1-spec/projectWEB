import { createFileRoute } from '@tanstack/react-router';
import { CreditsScreen } from '@/features/heritage/credits';
import { pageHead } from '@/features/heritage/metadata';
export const Route=createFileRoute('/credits')({head:()=>pageHead('Photography Credits','Image authors, original photographs, and licenses for the TAMYR heritage collection.'),component:CreditsScreen});
