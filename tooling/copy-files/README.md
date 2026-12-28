# Copy files

This private workspace package provides `copy-files` for package scripts. Add
`@swisspost/design-system-copy-files` as a `workspace:*` development dependency,
then pass one or more source patterns and a destination directory:

```json
"copy": "copy-files \"src/**/*.scss\" dist/"
```

Files are copied into the destination without their source directory structure.
Existing files are overwritten and unmatched patterns are ignored.
