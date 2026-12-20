import { Report } from "./types";
const memory=new Map<string,Report>();
export async function saveReport(report:Report) {
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL, key=process.env.SUPABASE_SERVICE_ROLE_KEY;
 if(url&&key){const {createClient}=await import("@supabase/supabase-js");const db=createClient(url,key);const {error}=await db.from("reports").upsert({id:report.id,created_at:report.createdAt,lines:report.lines,result:report.result,public_title:report.publicTitle});if(error) throw error;return;}
 memory.set(report.id,report);
}
export async function getReport(id:string):Promise<Report|null>{
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY;
 if(url&&key){const {createClient}=await import("@supabase/supabase-js");const db=createClient(url,key);const {data,error}=await db.from("reports").select("*").eq("id",id).maybeSingle();if(error||!data)return null;return {id:data.id,createdAt:data.created_at,lines:data.lines,result:data.result,publicTitle:data.public_title};}
 return memory.get(id)??null;
}
export async function saveLead(lead:{email:string;company?:string;role?:string;spendBand?:string;reportId:string}){
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY;
 if(url&&key){const {createClient}=await import("@supabase/supabase-js");const db=createClient(url,key);const {error}=await db.from("leads").insert(lead);if(error)throw error;return;}
 // Development fallback intentionally does not persist across restarts.
}
