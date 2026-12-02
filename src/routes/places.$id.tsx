import {createFileRoute} from '@tanstack/react-router';
import {PlaceDetails} from '@/features/heritage/details';
import {places} from '@/features/heritage/data';
import {pageHead} from '@/features/heritage/metadata';
export const Route=createFileRoute('/places/$id')({
head:({params})=>{const item=places.find(i=>i.id===params.id);return pageHead(item?.name.en??'Heritage Place',item?.intro.en??'Explore the heritage of Kazakhstan with TAMYR.');},
component:DetailRoute,
});
function DetailRoute(){const {id}=Route.useParams();return <PlaceDetails key={id} id={id}/>;}
