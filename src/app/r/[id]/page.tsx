import {notFound} from "next/navigation";import {getReport} from "@/lib/store";import Results from "@/components/Results";
export const dynamic="force-dynamic";
export default async function ReportPage({params}:{params:Promise<{id:string}>}){const {id}=await params;const report=await getReport(id);if(!report)notFound();return <Results report={report}/>}
