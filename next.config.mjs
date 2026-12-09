/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  async redirects() {
    return [
      { source: "/case-studies/metadata-driven-page-architecture", destination: "/articles/metadata-driven-page-architecture", permanent: true },
      { source: "/case-studies/shared-data-table-system", destination: "/articles/shared-data-table-state-ownership", permanent: true },
      { source: "/case-studies/persistent-routed-workspaces", destination: "/articles/routed-workspaces-over-nested-modals", permanent: true },
      { source: "/case-studies/workflow-driven-interfaces", destination: "/articles/collections/erp", permanent: true },
      { source: "/case-studies/reusable-form-systems", destination: "/articles/collections/erp", permanent: true },
      { source: "/case-studies/contextual-files-and-reporting", destination: "/articles/collections/erp", permanent: true },
      { source: "/case-studies/data-driven-application-shell", destination: "/articles/collections/erp", permanent: true },
    ];
  },
};

export default nextConfig;
