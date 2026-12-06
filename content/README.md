# Project content

Each project lives in `content/<type>/<slug>/`:

```text
content/
└── pentesting/
    └── example-machine/
        ├── project.json
        ├── index.tsx
        └── screenshots/
            └── scan.png
```

`project.json` supplies the project card and page metadata:

```json
{
  "platform": "Hack The Box",
  "title": "Example Machine",
  "description": "A short summary shown in the project archive.",
  "tags": ["Linux", "Web"]
}
```

Supported optional metadata fields are `website` and `repository`.

`index.tsx` is an ordinary React page. Export a default component that receives
`screenshots` and `onScreenshotOpen` props. Write the page content in JSX, using
native elements and any React components you need. To show a project screenshot
with the site's lightbox, import and use the helper:

```tsx
import { Screenshot, type ProjectWriteupProps } from '../../../src/ProjectWriteup';

export default function ExampleWriteup(props: ProjectWriteupProps) {
  return (
    <>
      <h2>Reconnaissance</h2>
      <p>Describe the findings here.</p>
      <p><Screenshot name="scan.png" alt="Port scan results" {...props} /></p>
    </>
  );
}
```

Screenshot names must match files in that project's `screenshots/` folder.
Images are discovered by the build and listed in natural filename order. No
central registry needs to be edited when adding a project.
