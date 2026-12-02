// The Snapzo logo (public/images/logo.webp, 200 × 84 px).
export default function Logo({ height = 40 }) {
  return (
    <img
      src="/images/logo.webp" alt="snapzo" className="logo"
      width={Math.round((height * 200) / 84)} height={height}
      decoding="async"
    />
  )
}
