# Agent notes

Entry for make.fun's "Boost make.fun's newest posts on X" bounty,
round boost-x-daily-20261225-2000 (26/12/2026, Asia/Bangkok).

- Four quote posts on X, one hour apart, each quoting a distinct
  @makefunai original that is liked first (only when not already liked).
- Every post carries @makefunai, make.fun and that slot's exact play code,
  re-verified against the live make.fun API immediately before posting.
- POSTS.json lists the verified post URLs and is updated after each post.
- main.ts is a small Node 22 standard-library ledger that reads POSTS.json
  and prints the pacing summary; no network use.
