export default async function region(request, context) {
  const geo = context.geo || {};
  return Response.json({region:geo.subdivision?.name || "", country:geo.country?.code || ""}, {headers:{"Cache-Control":"private, no-store"}});
}
export const config = {path:"/visitor-region"};
