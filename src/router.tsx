import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import { ErrorState } from "./components/ErrorState";
import { PendingState } from "./components/PendingState";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    defaultErrorComponent: ({ error, reset }) => (
      <ErrorState error={error as Error} reset={reset} />
    ),
    defaultPendingComponent: () => <PendingState />,
  });

  return router;
};
