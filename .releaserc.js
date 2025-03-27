module.exports = {
  branches: ['main'],
  tagFormat: '${version}',
  plugins: [
    ["@semantic-release/exec", {
      analyzeCommitsCmd: 'pnpx nx affected --target=version --base=last-release --parallel=1'
  }],
    ['@semantic-release/git', {
      message: 'chore: create new release ${nextRelease.version} [skip ci on prod]\n\n${nextRelease.notes}',
      assets: ['package.json', 'CHANGELOG.md', 'build/*'],
    }],
  ],
};
