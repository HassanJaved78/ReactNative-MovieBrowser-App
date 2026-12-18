import { QueryClient } from "@tanstack/react-query";

export default new QueryClient({
    defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,  // Data stays fresh for 5 minutes
      gcTime: 1000 * 60 * 30,  // Inactive cached data stays for 30 minutes
      retry: 2,  // Retry failed requests twice
      refetchOnWindowFocus: false,  //Disabled for our initial mobile setup
    },
  },
});