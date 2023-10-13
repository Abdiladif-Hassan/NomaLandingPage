/** @jsxRuntime classic */
/** @jsx jsx */
import { jsx, Image } from 'theme-ui';
import { Link } from 'components/link';

export default function Logo({ src, ...rest }) {
  return (
    <Link
      path="/"
      sx={{
        variant: 'links.logo',
        display: 'flex',
        cursor: 'pointer',
        mr: 2,
        width: "180px",
        objectFit: "contain",
      }}
      {...rest}
    >
      <Image src={src} alt="NomaPOS Logo" />
    </Link>
  );
}
