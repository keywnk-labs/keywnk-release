/** The address of a file in `public/`, under where the site is served from (`server.base` in rsbuild.config.ts). */
export const asset = (name: string) =>
	`${import.meta.env.BASE_URL.replace(/\/$/, "")}/${name}`;
