import { createFileRoute } from '@tanstack/react-router';
import { SettingsScreen } from '@/features/heritage/settings';
import { pageHead } from '@/features/heritage/metadata';
export const Route=createFileRoute('/settings')({head:()=>pageHead('Exploration Settings','Personalise your language, reading experience, appearance, and saved heritage progress.'),component:SettingsScreen});
