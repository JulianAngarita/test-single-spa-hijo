declare const System: any;
import { registerApplication, start } from "single-spa";

// Hijo Angular
registerApplication({
  name: "test-single-spa-hijo",
  app: () => System.import("test-single-spa-hijo"),
  activeWhen: ["/"],
});

// Inicializa single-spa
start({
  urlRerouteOnly: true,
});
