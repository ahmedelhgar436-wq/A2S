// Placeholder types. Once the schema in supabase/schema.sql is applied to your
// Supabase project, regenerate real types with:
//
//   npx supabase gen types typescript --project-id <your-project-id> > lib/supabase/database.types.ts
//
// Leaving this loose (rather than `unknown`) keeps the rest of the app compiling
// in the meantime.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Database = any;
