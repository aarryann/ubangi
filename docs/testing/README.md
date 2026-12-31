# Test seams and TDD

Use the public deployment API with temporary directories for filesystem behavior.
Inject filesystem failures at the activation boundary. Inspect build artifacts
through the build command. Use browser checks for layout and interaction and
coordinate native WebView checks with Congo.

## Red, green, refactor

1. Pick an uncovered criterion and the boundary that proves it.
2. Observe a focused test fail for the expected reason.
3. Make the smallest change that passes and refactor with tests green.
4. Record actual results and repeat for distinct behavior.

Reuse existing coverage. Avoid testing private helpers or duplicating assertions
across layers. Record planned cycles as plans until they are executed.

## Plans

- [Staged artifact validation](plans/staged-validation.md)
- [Cockpit browser behavior](plans/cockpit-browser.md)
