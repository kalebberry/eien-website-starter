# Validation

The vendored Vaelis CSS is pinned to upstream commit `d99f90bb4aff51a6fb73ac2795b72fac685c4f76` (Git blob `906046edfedbda0522866abefce962085358cb6e`). The architecture test verifies the LF-normalized Git blob identity.

CI is intended to run architecture checks, token tests, production build and browser smoke tests at five widths across three engines. Results must be inspected before merging. These are starter integration checks, not a full Vaelis regression suite or AI evaluation.

The browser tests inject a small grid into the built homepage rather than shipping demo pages. No public playground is needed.
