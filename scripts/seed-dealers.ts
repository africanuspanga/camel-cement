/**
 * Seeds the verified Camel Cement dealer directory supplied by the client
 * (website review, August 2026) and removes the earlier demo placeholders.
 *
 * The client's list gives dealer names and trading areas only. Phone numbers,
 * street addresses, map coordinates, opening hours and stocked grades are NOT
 * invented here — they are left null until the client supplies them, so the
 * public directory never shows a number that does not connect.
 *
 * Run: npx dotenv -e .env.local -- npx tsx scripts/seed-dealers.ts
 */
import { createClient } from "@supabase/supabase-js";

interface SeedDealer {
  name: string;
  /** Set when the listing is a named individual rather than a company. */
  contactPerson: string | null;
  /** Trading area exactly as given by the client. */
  area: string | null;
  region: string;
  district: string | null;
}

const dealers: SeedDealer[] = [
  {
    name: "Bossboss",
    contactPerson: null,
    area: "Vikindu",
    region: "Pwani",
    district: "Mkuranga",
  },
  {
    name: "Bozen",
    contactPerson: null,
    area: "Kigamboni",
    region: "Dar es Salaam",
    district: "Kigamboni",
  },
  {
    name: "Erick Mugisha",
    contactPerson: "Erick Mugisha",
    area: "Mbagala",
    region: "Dar es Salaam",
    district: "Temeke",
  },
  {
    name: "Abdurahman Yusuph",
    contactPerson: "Abdurahman Yusuph",
    area: "Mbagala",
    region: "Dar es Salaam",
    district: "Temeke",
  },
  {
    // The client's list gives no trading area for this dealer.
    name: "Pastory Shayo",
    contactPerson: "Pastory Shayo",
    area: null,
    region: "Dar es Salaam",
    district: null,
  },
  {
    name: "Saleh Mtumw",
    contactPerson: "Saleh Mtumw",
    area: "Bagamoyo",
    region: "Pwani",
    district: "Bagamoyo",
  },
  {
    name: "Huruma Investment",
    contactPerson: null,
    area: "Kimara",
    region: "Dar es Salaam",
    district: "Ubungo",
  },
  {
    name: "Kiem General Supply",
    contactPerson: null,
    area: "Kibaha",
    region: "Pwani",
    district: "Kibaha",
  },
  {
    name: "Hadim",
    contactPerson: null,
    area: "Kisemvule",
    region: "Pwani",
    district: "Mkuranga",
  },
  {
    name: "Kwetu Africa",
    contactPerson: null,
    area: "Kisemvule",
    region: "Pwani",
    district: "Mkuranga",
  },
];

async function main() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) {
    throw new Error(
      "NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set"
    );
  }

  const supabase = createClient(url, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  // Clear the invented demo directory that shipped with the prototype.
  const { error: deleteError, count: removed } = await supabase
    .from("dealers")
    .delete({ count: "exact" })
    .like("notes", "%sample dealer%");
  if (deleteError) throw deleteError;

  const rows = dealers.map((dealer) => ({
    name: dealer.name,
    authorised: true,
    contact_person: dealer.contactPerson,
    // Left null on purpose — see the file header.
    phone: null,
    whatsapp: null,
    email: null,
    region: dealer.region,
    district: dealer.district,
    address: dealer.area,
    latitude: null,
    longitude: null,
    opening_hours: null,
    products: [],
    delivery_available: false,
    collection_available: true,
    notes: "Client-supplied directory, August 2026. Contact details pending.",
    active: true,
  }));

  const { error, count } = await supabase
    .from("dealers")
    .insert(rows, { count: "exact" });
  if (error) throw error;

  console.log(`✔ Removed ${removed ?? 0} demo dealer entries`);
  console.log(`✔ Seeded ${count ?? rows.length} client-supplied dealers`);
  console.log(
    "  Still needed from the client: phone numbers, street addresses,",
    "map coordinates, opening hours, stocked grades, and the trading area for Pastory Shayo."
  );
}

main().catch((err) => {
  console.error("Dealer seed failed:", err.message ?? err);
  process.exit(1);
});
