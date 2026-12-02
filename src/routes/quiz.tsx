import { createFileRoute } from '@tanstack/react-router';
import { QuizScreen } from '@/features/heritage/quiz';
import { pageHead } from '@/features/heritage/metadata';
export const Route=createFileRoute('/quiz')({head:()=>pageHead('Cultural Quiz','Test your cultural knowledge with fifteen questions about Kazakhstan and save your results.'),component:QuizScreen});
