import { z } from "zod";

// zod 4 probes `new Function` while building object schemas. The app's CSP has
// no 'unsafe-eval', so the probe is reported as a violation on every page load
// even though zod catches it. jitless skips the probe. This module must be
// imported before any schema module.
z.config({ jitless: true });
