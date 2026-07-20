# TODO

- [x] Refactor `src/hooks/useData.ts` to remove Supabase usage entirely

  - [ ] Remove `supabase` import and `canUseSupabase` logic
  - [ ] Each hook should return data strictly from `src/data/portfolioData.ts`
  - [ ] Keep hook signatures/exports unchanged for components compatibility
  - [ ] Ensure `loading` states behave consistently (offline: not loading / immediate)
- [x] Run TypeScript build / lint to ensure no compile errors


