'use client';

import Link, { LinkProps } from 'next/link';
import { useRouteLoader } from '@/components/RouteLoaderProvider';

type LinkWithLoaderProps = LinkProps & {
  className?: string;
  children: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
};

const LinkWithLoader = ({ className, children, onClick, ...props }: LinkWithLoaderProps) => {
  const { startLoading } = useRouteLoader();

  return (
    <Link
      {...props}
      className={className}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          startLoading();
        }
      }}
    >
      {children}
    </Link>
  );
};

export default LinkWithLoader;
