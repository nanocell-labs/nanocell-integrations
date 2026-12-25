# `@nanocell/harness-runtime`

Framework-agnostic sandbox mount layout, host-path symlink mirroring, policy views, interactive host-access grants, and multi-session cell lifecycle management built on [`@nanocell/core`](https://github.com/nanocell-labs/nanocell).

## Features

- **3-layer mount isolation** (`MountLayout`) — workspace CoW/RW mount, optional harness home mount with secret-path deny rules, browse-only `/host` discovery, and isolated `/tmp`.
- **Host-path symlink mirroring** (`PathMapper` / `PolicyMirror`) — transparent translation between guest sandbox paths and host paths while enforcing `PolicyVfs` rules across all aliases.
- **Interactive host-access grants** (`AccessGrantManager`) — session-scoped approval workflow for read/write access outside the workspace.
- **Session cell lifecycle** (`CellManager`) — manages per-session Nanocell instances, shared elastic memory pool limits, and clean disposal/hot-swap.

## License

[MIT](../../LICENSE)
