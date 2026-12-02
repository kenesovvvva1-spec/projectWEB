import {createFileRoute} from '@tanstack/react-router';
import {ArtifactDetails} from '@/features/heritage/details';
import {artifacts} from '@/features/heritage/data';
import {pageHead} from '@/features/heritage/metadata';
export const Route=createFileRoute('/artifacts/$id')({
head:({params})=>{const item=artifacts.find(i=>i.id===params.id);return pageHead(item?.name.en??'Cultural Artifact',item?.intro.en??'Explore the heritage of Kazakhstan with TAMYR.');},
component:DetailRoute,
});
function DetailRoute(){const {id}=Route.useParams();return <ArtifactDetails key={id} id={id}/>;}
