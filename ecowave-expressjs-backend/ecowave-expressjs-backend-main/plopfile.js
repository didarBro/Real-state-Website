module.exports = function (plop) {
  plop.setGenerator("module", {
    description: "Create a backend module",
    prompts: [
      {
        type: "input",
        name: "name",
        message: "Module name (e.g. partner):",
      },
    ],
    actions: [
      {
        type: "add",
        path: "src/modules/{{name}}/{{name}}.controller.ts",
        templateFile: "plop-templates/controller.hbs",
      },
      {
        type: "add",
        path: "src/modules/{{name}}/{{name}}.service.ts",
        templateFile: "plop-templates/service.hbs",
      },
      {
        type: "add",
        path: "src/modules/{{name}}/{{name}}.model.ts",
        templateFile: "plop-templates/model.hbs",
      },
      {
        type: "add",
        path: "src/modules/{{name}}/{{name}}.route.ts",
        templateFile: "plop-templates/route.hbs",
      },
      {
        type: "add",
        path: "src/modules/{{name}}/{{name}}.interface.ts",
        templateFile: "plop-templates/interface.hbs",
      },
      {
        type: "add",
        path: "src/modules/{{name}}/{{name}}.validation.ts",
        templateFile: "plop-templates/validation.hbs",
      },
    ],
  });
};
