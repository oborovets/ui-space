import { z } from 'zod';

const optionalString = <T extends z.ZodType>(schema: T) => schema.optional().catch(undefined);

const filtersSchema = z.object({
  type: optionalString(z.enum(['income', 'expense'])),
  category: optionalString(z.uuid()),
  member: optionalString(z.uuid()),
  month: optionalString(z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/)),
  from: optionalString(z.iso.date()),
  to: optionalString(z.iso.date()),
  page: optionalString(z.coerce.number().int().min(1)),
});

export type TransactionFilters = z.output<typeof filtersSchema>;

export type RawSearchParams = Record<string, string | string[] | undefined>;

export function parseTransactionFilters(searchParams: RawSearchParams): TransactionFilters {
  const flat: Record<string, string | undefined> = {};
  for (const [key, value] of Object.entries(searchParams)) {
    flat[key] = Array.isArray(value) ? value[0] : value;
  }
  return filtersSchema.parse(flat);
}
