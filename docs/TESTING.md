# Testing

Run npm run lint, npm test, npm run build and npm run build:forge. Run npm run test:e2e -- --workers=1. TRACE_TEST_PORT selects a spare port. TRACE_TEST_OCR=true exercises English OCR. TRACE_TEST_CONVEX=true uses the configured local database. TRACE_TEST_FORGE_MOCK=true exercises a test-only Forge host with an interrupted canvas save. Mock evidence does not establish a successful production deployment.

Current run on 2026-12-01 passed TypeScript, 13 unit and integration tests, and the simulated Forge browser flow. Live Forge smoke tests remain pending.

Lint, Forge production build and manifest validation passed. All three local Convex browser workflows passed with English OCR enabled. Build output retains large Excalidraw dependency chunks.
