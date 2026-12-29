/* Bridge: crud.js builds its engine as a module pattern; this exposes it on window.CRUDAPI.
   (Kept separate so app.js never depends on internal variable names.) */
(function () {
  "use strict";
  // crud.js assigned its engine to a local closure; re-create the public API by
  // calling the factory it registered on window.CRUD_FACTORY.
  if (window.CRUD_FACTORY) window.CRUDAPI = window.CRUD_FACTORY();
})();