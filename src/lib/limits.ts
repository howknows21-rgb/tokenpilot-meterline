const buckets=new Map<string,{count:number;start:number}>();
export function rateLimit(key:string,limit:number,windowMs:number){const now=Date.now(),b=buckets.get(key);if(!b||now-b.start>windowMs){buckets.set(key,{count:1,start:now});return true;}if(b.count>=limit)return false;b.count++;return true;}
export function clientIp(req:Request){return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim()??"unknown";}
