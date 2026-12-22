# Testing notes

Automated geometry tests cover rectangle area, Manhattan adjacency and point-in-polygon behavior.

Manual smoke-test checklist:
- [ ] Start level one and pair one amber anchor with one cyan anchor.
- [ ] Trace an orthogonal rectangle of 12 cells and seal it.
- [ ] Confirm level two becomes available after the first win.
- [ ] Pair both polarity pairs and trace an 18-cell enclosure.
- [ ] Confirm timer expiry and tension overflow show the loss overlay.
- [ ] Confirm R resets the active stage.

The game uses a static browser runtime and has no third-party runtime dependencies.