export const siteUrl=(process.env.NEXT_PUBLIC_APP_URL||"https://ai.quiiktool.com").replace(/\/$/,"");
export const authEnabled=Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY&&process.env.CLERK_SECRET_KEY);
export const siteName="AI QuiikTool";
