import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Every page is dynamic (auth, balances, jobs), so no incremental cache is configured: that keeps
// the deploy on the Workers free plan with no R2 bucket.
export default defineCloudflareConfig({});
