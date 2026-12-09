# Counter dependency patch

The shared-buffer 0.1.4 source and licenses are reused from the maintained Workbench counter example. Only its memmap2 dependency is pinned to the repaired 0.9.11 release for RUSTSEC-2026-0186. Cargo.toml.orig preserves the upstream requirement.

The example now uses tari_template_lib 0.38.0 and tari_template_test_tooling 0.50.1, with the same lockfile as Workbench. Linux CI runs its actual owner/public-reader/denied-writer and rollback tests, then builds release WASM. This does not establish network or broader authorization safety. The November 3 upstream advisory assessment records remaining engine and built-in governance issues with no published compatible fix.

The counter test tooling brings in `gix-hash 0.18`, which requires `faster-hex 0.10`. The vendored [faster-hex 0.10.1](https://github.com/nervosnetwork/faster-hex/tree/c817979830ea5be2eafe0b0c99cb83b017ae2b8f) keeps its upstream Rust sources and license notices. Its manifest selects `heapless 0.9.4`, the first release patched for RUSTSEC-2026-0574 through RUSTSEC-2026-0582. The counter's Tari runtime and test-tooling versions stay pinned.
