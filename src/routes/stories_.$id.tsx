import {createFileRoute} from '@tanstack/react-router';
import {StoryDetails} from '@/features/heritage/details';
import {stories} from '@/features/heritage/data';
import {pageHead} from '@/features/heritage/metadata';
export const Route=createFileRoute('/stories_/$id')({
head:({params})=>{const item=stories.find(i=>i.id===params.id);return pageHead(item?.name.en??'Cultural Story',item?.intro.en??'Explore the heritage of Kazakhstan with TAMYR.');},
component:DetailRoute,
});
function DetailRoute(){const {id}=Route.useParams();return <StoryDetails key={id} id={id}/>;}
