/**
 * Creates or updates the visual regression report comment on a pull request.
 *
 * Used by deploy-vrt-report.yaml ("Update pull request comment" step).
 * The values are passed as environment variables:
 * - PR_NUMBER: resolved from the trusted workflow_run payload, never from the artifact
 * - STATUS: "changed" when visual differences were detected, anything else means no differences
 * - REPORT_URL: URL of the deployed report, empty when the deployment failed or was skipped
 * - APPROVED: "true" when the changes are approved in the pull request description
 * - HEAD_SHA: commit the visual regression tests ran on
 * - RUN_URL: URL of the "Visual Regression Tests" workflow run
 */
export default async function run({ github, context }) {
  const { PR_NUMBER, STATUS, REPORT_URL, APPROVED, HEAD_SHA, RUN_URL } = process.env;
  const marker = '<!-- vrt-report -->';

  if (!PR_NUMBER || Number(PR_NUMBER) <= 0) {
    return;
  }

  const footer = `<sub>Commit ${HEAD_SHA.slice(0, 7)} · [Workflow run](${RUN_URL})</sub>`;

  const comments = await github.paginate(github.rest.issues.listComments, {
    owner: context.repo.owner,
    repo: context.repo.repo,
    issue_number: Number(PR_NUMBER),
    per_page: 100,
  });
  const existing = comments.find(
    c => c.user.login === 'github-actions[bot]' && c.body.includes(marker),
  );

  let body;

  if (STATUS === 'changed') {
    const approval =
      APPROVED === 'true'
        ? '✅ **Approved** in the pull request description.'
        : [
            '⏳ **Action required:**',
            '1. Review the differences in the report above.',
            '2. If the changes are **intentional**: check the "Visual changes detected and approved" checkbox in the pull request description, then re-run the "Visual Regression Tests" workflow or push a new commit.',
            '3. If the changes are **unintentional**: update your code to match the baseline.',
          ].join('\n');

    // The deploy step may have failed or been skipped, leaving no report URL.
    // Fall back to the workflow run so the link is never broken.
    const reportLink = REPORT_URL
      ? `**[Open the visual comparison report](${REPORT_URL})**, select a failed test and switch between the *Diff*, *Actual*, *Expected*, *Side by side* and *Slider* views.`
      : `The report could not be deployed. Download the artifacts from the **[workflow run](${RUN_URL})** instead.`;

    body = [
      marker,
      '## 🧪 Visual Regression Test Results',
      '',
      `Visual changes detected. ${reportLink}`,
      '',
      "> ⚠️ The report is generated from this pull request's code and hosted on a preview URL. Treat it as untrusted content.",
      '',
      approval,
      '',
      'After merging, the new screenshots automatically become the baseline of the target branch.',
      '',
      footer,
    ].join('\n');
  } else if (existing) {
    body = [
      marker,
      '## 🧪 Visual Regression Test Results',
      '',
      '✅ No visual changes detected in the latest run.',
      '',
      footer,
    ].join('\n');
  } else {
    return;
  }

  if (existing) {
    await github.rest.issues.updateComment({
      owner: context.repo.owner,
      repo: context.repo.repo,
      comment_id: existing.id,
      body,
    });
  } else {
    await github.rest.issues.createComment({
      owner: context.repo.owner,
      repo: context.repo.repo,
      issue_number: Number(PR_NUMBER),
      body,
    });
  }
}
