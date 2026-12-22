// Makes image paths from the JSON files work wherever the site is hosted
export const asset = (path) => import.meta.env.BASE_URL + path.replace(/^\//, "");
