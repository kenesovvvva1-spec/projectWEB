import { createFileRoute } from '@tanstack/react-router';
import { MapScreen } from '@/features/heritage/screens';
import { pageHead } from '@/features/heritage/metadata';
export const Route = createFileRoute('/map')({
validateSearch: (search: Record<string, unknown>): {region?:string} => typeof search['region']==='string' ? {region:search['region']} : {},
head:()=>pageHead('Explore Kazakhstan','An interactive educational atlas of Kazakhstan’s cultural, historical, and natural heritage.'),
component:MapRoute,
});
function MapRoute(){const {region}=Route.useSearch();return <MapScreen key={region??'all'} {...(region?{initialRegion:region}:{})}/>;}
