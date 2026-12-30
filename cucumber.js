module.exports = {
  default: {
    paths: ['features/*.feature'],
    requireModule: ['tsx/cjs'], // permite ejecutar TypeScript
    require: ['steps/*.ts'],
    format: ['progress', 'html:reports/reporte.html'],
  },
};
