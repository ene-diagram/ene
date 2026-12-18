# Changesets

사용자에게 보이는 변경이 있는 PR 은 `pnpm changeset` 으로 변경 기록을 하나 추가한다.
배포는 손으로 한다. CI 는 배포하지 않는다. 릴리스할 때 `pnpm changeset version` 으로 쌓인 기록을 반영하고 `pnpm release` 로 npm 에 올린다(README 의 Release 절 참고).
