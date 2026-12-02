import { createFileRoute } from '@tanstack/react-router';
import { AchievementsScreen } from '@/features/heritage/screens';
import { pageHead } from '@/features/heritage/metadata';
export const Route = createFileRoute('/achievements')({
head:()=>pageHead('Discovery Achievements','Track meaningful milestones earned by exploring the heritage of Kazakhstan.'),
component:AchievementsScreen,
});
