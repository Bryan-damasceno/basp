/// <reference path="../database-types.d.ts" />

migrate(
  (app) => {
    const collection = new Collection({
      type: "base",
      name: "pedidos",
      listRule: null,
      viewRule: null,
      createRule: "",
      updateRule: null,
      deleteRule: null,
      fields: [
        { type: "text", name: "nome", required: true, max: 120 },
        { type: "text", name: "telefone", required: true, max: 40 },
        { type: "text", name: "cep", required: false, max: 20 },
        { type: "text", name: "endereco", required: true, max: 300 },
        { type: "text", name: "cidade", required: false, max: 120 },
        { type: "select", name: "kit", required: false, maxSelect: 1, values: ["1un", "2un", "3un"] },
        { type: "text", name: "observacao", required: false, max: 500 },
        { type: "autodate", name: "created", onCreate: true, onUpdate: false },
      ],
    });
    app.save(collection);
  },
  (app) => {
    const collection = app.findCollectionByNameOrId("pedidos");
    app.delete(collection);
  }
);
