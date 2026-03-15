module.exports = {
  packagerConfig: {
    asar: true,
    name: 'Cash-Report',
    executableName: 'Cash-Report',
  },
  rebuildConfig: {},
  makers: [
    {
      name: '@electron-forge/maker-squirrel',
      config: {
        name: 'cash_report',
        authors: 'Bhor',
        description: 'Cash Reporting System',
      },
    },
  ],
};
