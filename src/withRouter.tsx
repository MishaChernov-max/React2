import type { ComponentType } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

export interface WithRouterProps {
  router: {
    location: ReturnType<typeof useLocation>;
    navigate: ReturnType<typeof useNavigate>;
    params: Record<string, string | undefined>;
  };
}

export function withRouter<T extends WithRouterProps>(
  Component: ComponentType<T>,
) {
  return function ComponentWithRouterProp(
    props: Omit<T, keyof WithRouterProps>,
  ) {
    const location = useLocation();
    const navigate = useNavigate();
    const params = useParams();

    return (
      <Component {...(props as T)} router={{ location, navigate, params }} />
    );
  };
}
