import { type RouteConfig, index, layout, prefix, route } from "@react-router/dev/routes";

export default [
  // Public
  index("routes/_index.tsx"),
  route("faq", "routes/faq.tsx"),
  route("request/new", "routes/request.new.tsx"),

  // Auth
  route("login", "routes/login.tsx"),
  route("login-euser", "routes/login-euser.tsx"),
  route("logout", "routes/logout.tsx"),
  route("unauthorized", "routes/unauthorized.tsx"),
  route("timeout", "routes/timeout.tsx"),

  // End User (protected)
  layout("routes/euser.tsx", [
    route("euser/status", "routes/euser.status.tsx"),
    ...prefix("euser/request/:id", [
      layout("routes/euser.request.$id.tsx", [
        index("routes/euser.request.$id._index.tsx"),
        route("edit", "routes/euser.request.$id.edit.tsx"),
        route("event", "routes/euser.request.$id.event.tsx"),
        route("travel", "routes/euser.request.$id.travel.tsx"),
        route("lodging", "routes/euser.request.$id.lodging.tsx"),
        route("costs", "routes/euser.request.$id.costs.tsx"),
        route("fiscal", "routes/euser.request.$id.fiscal.tsx"),
        route("documents", "routes/euser.request.$id.documents.tsx"),
        route("travelers", "routes/euser.request.$id.travelers.tsx"),
        route("submit", "routes/euser.request.$id.submit.tsx"),
        route("cancel", "routes/euser.request.$id.cancel.tsx"),
        route("email", "routes/euser.request.$id.email.tsx"),
        route("print", "routes/euser.request.$id.print.tsx"),
      ]),
    ]),
  ]),

  // Admin (protected)
  layout("routes/admin.tsx", [
    ...prefix("admin", [
      index("routes/admin._index.tsx"),
      route("search", "routes/admin.search.tsx"),
      ...prefix("request/:id", [
        layout("routes/admin.request.$id.tsx", [
          index("routes/admin.request.$id._index.tsx"),
          route("status", "routes/admin.request.$id.status.tsx"),
          route("event", "routes/admin.request.$id.event.tsx"),
          route("travel", "routes/admin.request.$id.travel.tsx"),
          route("lodging", "routes/admin.request.$id.lodging.tsx"),
          route("costs", "routes/admin.request.$id.costs.tsx"),
          route("documents", "routes/admin.request.$id.documents.tsx"),
          route("travelers", "routes/admin.request.$id.travelers.tsx"),
          route("print", "routes/admin.request.$id.print.tsx"),
          route("print-mayor", "routes/admin.request.$id.print-mayor.tsx"),
          route("print-checklist", "routes/admin.request.$id.print-checklist.tsx"),
        ]),
      ]),
      // Reports
      layout("routes/admin.reports.tsx", [
        ...prefix("reports", [
          index("routes/admin.reports._index.tsx"),
          route("cost-coib", "routes/admin.reports.cost-coib.tsx"),
          route("cost-purpose", "routes/admin.reports.cost-purpose.tsx"),
          route("cost-fiscal", "routes/admin.reports.cost-fiscal.tsx"),
          route("cost-fiscal-summary", "routes/admin.reports.cost-fiscal-summary.tsx"),
          route("cost-destination", "routes/admin.reports.cost-destination.tsx"),
          route("cost-custom", "routes/admin.reports.cost-custom.tsx"),
          route("cost-master", "routes/admin.reports.cost-master.tsx"),
          route("requests-by-traveler", "routes/admin.reports.requests-by-traveler.tsx"),
          route("og-funded", "routes/admin.reports.og-funded.tsx"),
          route("other-funded", "routes/admin.reports.other-funded.tsx"),
          route("forest-travel", "routes/admin.reports.forest-travel.tsx"),
          route("port-travel", "routes/admin.reports.port-travel.tsx"),
          route(":report/pdf", "routes/admin.reports.$report.pdf.tsx"),
        ]),
      ]),
    ]),
  ]),
] satisfies RouteConfig;
