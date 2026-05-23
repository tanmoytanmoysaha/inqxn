"use client";

import React from "react";
import NextLink from "next/link";
import { useRouter, usePathname, useSearchParams, useParams as useNextParams } from "next/navigation";

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  params?: Record<string, any>;
  search?: any;
  children: React.ReactNode;
}

export function Link({ to, params, search, children, className, style, onClick, ...props }: LinkProps) {
  let href = to;

  // Resolve path parameters
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      href = href.replace(`$${key}`, String(value)).replace(`:${key}`, String(value));
    }
  }

  // Resolve search query parameters
  if (search) {
    let searchParamsObj = {};
    if (typeof search === "function") {
      try {
        searchParamsObj = search({});
      } catch (e) {
        searchParamsObj = {};
      }
    } else if (typeof search === "object") {
      searchParamsObj = search;
    }
    const searchString = new URLSearchParams(searchParamsObj).toString();
    if (searchString) {
      href += `?${searchString}`;
    }
  }

  return (
    <NextLink href={href} className={className} style={style} onClick={onClick} {...props}>
      {children}
    </NextLink>
  );
}

export function useNavigate() {
  const router = useRouter();

  return (options: { to: string; params?: Record<string, any>; search?: any }) => {
    let href = options.to;

    // Resolve path parameters
    if (options.params) {
      for (const [key, value] of Object.entries(options.params)) {
        href = href.replace(`$${key}`, String(value)).replace(`:${key}`, String(value));
      }
    }

    // Resolve search query parameters
    if (options.search) {
      let searchParamsObj = {};
      if (typeof options.search === "function") {
        try {
          searchParamsObj = options.search({});
        } catch (e) {
          searchParamsObj = {};
        }
      } else if (typeof options.search === "object") {
        searchParamsObj = options.search;
      }
      const searchString = new URLSearchParams(searchParamsObj).toString();
      if (searchString) {
        href += `?${searchString}`;
      }
    }

    router.push(href);
  };
}

export function useLocation() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  return {
    pathname: pathname || "",
    search: searchParams ? `?${searchParams.toString()}` : "",
  };
}

export function useParams(options?: any): any {
  const params = useNextParams();
  return (params || {}) as any;
}

export function getRouteApi(route: string) {
  return {
    useParams: (): any => {
      const params = useNextParams();
      return (params || {}) as any;
    },
  };
}
