/**
 * Prefix a public asset path with the basePath (set by Next.js config).
 *
 * Use this for plain <a href> links to files in /public — Next.js's
 * basePath/assetPrefix only auto-prefixes <Link>, <Image>, and CSS-loaded
 * URLs. Plain anchors must be prefixed manually.
 *
 * Example: <a href={asset('/Gokul_R_Resume.pdf')}>CV</a>
 */
export function asset(path: string): string {
    const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
    return `${base}${path}`;
}
