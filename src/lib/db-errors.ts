import "server-only";
type Failure={code:string;message:string;status:number};
export function databaseFailure(error:unknown,operation:string):Failure{
 const e=error as {code?:unknown;message?:unknown;name?:unknown}|null;
 const raw=typeof e?.code==="string"?e.code:"";
 const message=typeof e?.message==="string"?e.message.toLowerCase():"";
 let result:Failure={code:"DB_UNAVAILABLE",message:"Database temporarily unavailable. Please retry.",status:503};
 if(["DB_CONFIG_MISSING","DB_URL_INVALID","DB_SECRET_REQUIRED"].includes(raw))result={code:raw,message:"Database setup is incomplete. Contact the site administrator.",status:503};
 else if(["42P01","PGRST205","PGRST204","42703","PGRST202","42883"].includes(raw))result={code:"DB_SCHEMA_MISSING",message:"Database setup needs updating. Contact the site administrator.",status:503};
 else if(raw==="42501")result={code:"DB_PERMISSION_DENIED",message:"Database access is not configured correctly.",status:503};
 else if(["PGRST301","PGRST302","PGRST303","401","403"].includes(raw)||/invalid api key|invalid jwt|jwt expired|unauthorized|forbidden/.test(message))result={code:"DB_AUTH_FAILED",message:"Database credentials could not be verified.",status:503};
 else if(raw==="P0001"&&message==="assessment_rate_limit")result={code:"ASSESSMENT_RATE_LIMIT",message:"Hourly submission limit reached. Please try again later.",status:429};
 else if(["23502","23503","23514","22P02"].includes(raw))result={code:"DB_SCHEMA_CONSTRAINT",message:"Database schema does not accept this record. Contact the site administrator.",status:503};
 else if(/timeout|timed out|abort|fetch failed|network/.test(message)||e?.name==="TimeoutError"||e?.name==="AbortError")result={code:"DB_CONNECTION_TIMEOUT",message:"The database did not respond. Please retry.",status:503};
 // No raw error text, tokens, request data or personal identifiers in logs or browser responses.
 console.error("[AI QuiikTool]",operation,result.code,/^[A-Z0-9_]{1,35}$/.test(raw)?raw:"");
 return result;
}
