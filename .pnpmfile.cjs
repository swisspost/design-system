module.exports = {
  hooks: {
    readPackage(pkg) {
      if (pkg.name === 'primeng' && pkg.version === '21.1.10') {
        // Keep PrimeNG's CDK separate from Optimus UI's incompatible CDK peer.
        delete pkg.peerDependencies['@angular/cdk'];
        pkg.dependencies['@angular/cdk'] = '21.2.14';
      }
      return pkg;
    },
  },
};
