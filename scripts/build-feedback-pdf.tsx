/**
 * Renders the client feedback document to a clean PDF.
 *
 * Deliberately plain: an H1, H2 section headings, and body text. No footer,
 * no page numbers, no decoration.
 *
 * Run: npx tsx scripts/build-feedback-pdf.tsx
 */
import { renderToFile, Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import { resolve } from "path";

const styles = StyleSheet.create({
  page: {
    paddingTop: 64,
    paddingBottom: 64,
    paddingHorizontal: 64,
    fontSize: 11,
    lineHeight: 1.6,
    color: "#20231f",
    fontFamily: "Helvetica",
  },
  h1: {
    fontSize: 24,
    fontFamily: "Helvetica-Bold",
    marginBottom: 6,
    color: "#003a14",
  },
  intro: {
    fontSize: 11,
    color: "#3f443f",
    marginBottom: 26,
  },
  h2: {
    fontSize: 14,
    fontFamily: "Helvetica-Bold",
    marginTop: 22,
    marginBottom: 8,
    color: "#003a14",
  },
  body: {
    marginBottom: 8,
  },
  item: {
    marginBottom: 6,
    paddingLeft: 12,
  },
  question: {
    marginBottom: 8,
    paddingLeft: 12,
    fontFamily: "Helvetica-Bold",
  },
});

const Section = ({
  heading,
  paragraphs = [],
  items = [],
  questions = [],
}: {
  heading: string;
  paragraphs?: string[];
  items?: string[];
  questions?: string[];
}) => (
  <View wrap={false}>
    <Text style={styles.h2}>{heading}</Text>
    {paragraphs.map((p) => (
      <Text key={p.slice(0, 24)} style={styles.body}>
        {p}
      </Text>
    ))}
    {items.map((i) => (
      <Text key={i.slice(0, 24)} style={styles.item}>
        {"•  "}
        {i}
      </Text>
    ))}
    {questions.map((q) => (
      <Text key={q.slice(0, 24)} style={styles.question}>
        {"?  "}
        {q}
      </Text>
    ))}
  </View>
);

const Doc = (
  <Document
    title="Camel Cement Website — Updates and Feedback Required"
    author="Camel Cement Website Team"
  >
    <Page size="A4" style={styles.page}>
      <Text style={styles.h1}>Camel Cement Website</Text>
      <Text style={styles.intro}>
        Updates completed from your review notes and the follow-up meeting, and
        the points where we now need your feedback. 9 August 2026.
      </Text>

      <Section
        heading="Products and Bag Designs"
        paragraphs={[
          "The range has been rebuilt around the seven new bag designs. Product names, cement types, strength classes and bag weights were taken directly from the artwork you supplied.",
        ]}
        items={[
          "PowerCrete — Portland Composite Cement, CEM II / C-M 32.5N",
          "PowerCem — Portland Composite Cement, CEM II / C-M 32.5R",
          "SupaImara — Portland Composite Cement, CEM II / B-M 42.5N",
          "DuraStone — Portland Composite Cement, CEM VI (S-L) 42.5N",
          "Ngamia — Ordinary Portland Cement, CEM I 42.5N",
          "ImaraPlus — Portland Composite Cement, CEM II / B-M 42.5R",
          "Duramax — Portland Composite Cement, CEM VI (S-L) 42.5R",
          "Old product links such as /products/42-5n now redirect to their replacement, so nothing breaks for anyone who saved a page.",
        ]}
      />

      <Section
        heading="Product Information Corrections"
        items={[
          "All classifications updated to the EN 197-1 format you supplied.",
          "EN 197 corrected to EN 197-1 everywhere on the site.",
          "32.5N: Site Concrete removed from applications.",
          "32.5R: Masonry work and Plastering added. Foundations and Mortar removed from applications.",
          "42.5N: Paving Products and Bricks & Blocks removed. Building Foundations, High-rise buildings and large foundations, and Roads, tunnels and bridges added.",
        ]}
      />

      <Section
        heading="Pricing"
        paragraphs={[
          "Each product now carries its own price. Your team can change the price of any product from the admin dashboard under Products, and the website, cart and order pages update immediately. A default price covers any product left without its own price.",
        ]}
      />

      <Section
        heading="Customer Accounts and Repeat Ordering"
        paragraphs={[
          "You told us regular customers were retyping their details on every order. Two things now solve this.",
        ]}
        items={[
          "Details are remembered on the customer's own device after their first order, and filled in automatically next time.",
          "Customers can create an account with an email sign-in link. No password. They get saved delivery details, full order history, and a Reorder button that loads any past order back into the cart in one tap.",
        ]}
      />

      <Section
        heading="Camel Build Assistant"
        items={[
          "Moved to OpenAI.",
          "Now answers in English, Kiswahili and Chinese, so your Chinese engineers in Tanzania can use it.",
          "English replies follow ASD Simplified Technical English: short sentences, plain words, consistent terms.",
          "The asterisk symbols that appeared in answers have been removed.",
        ]}
      />

      <Section
        heading="Website Content"
        items={[
          "Home, About, Projects, Resources, News and Careers rewritten to your draft copy.",
          "Your full Quality Policy added to the Quality page.",
          "Careers expanded with Life at Camel Cement, Graduate and Internship opportunities, employee stories and the Equal Opportunity statement.",
          "Campaign line changed to Building Stronger. Together.",
          "Careers added to the main navigation.",
          "The Amsons Group logo band moved down to sit above the closing section on the home page.",
        ]}
      />

      <Section
        heading="Contact and Social"
        items={[
          "A map of the Mbagala office added to the Contact page, with a directions link.",
          "The overflowing email text on the Contact page fixed.",
          "Instagram, Facebook and TikTok icons added to the Contact page and the footer.",
          "A WhatsApp button added to every page, opening a chat with a ready-written greeting.",
          "Phone number corrected to +255 788 826 188 across the whole website, to match the number printed on the new bags.",
        ]}
      />

      <Section
        heading="Calculator"
        items={[
          "Customers can now choose their cement grade, or let the calculator recommend one.",
          "Measurements can be entered in metres or feet.",
        ]}
      />

      <Section
        heading="Dealers"
        paragraphs={[
          "The sample dealer entries used during development have been removed and replaced with your ten dealers.",
        ]}
      />

      <Section
        heading="Where We Need Your Feedback"
        questions={[
          "Dealer contact details. We have the ten names and areas. We need phone numbers, physical addresses and opening hours for each, plus the trading area for Pastory Shayo.",
          "Which cement grades does each dealer stock?",
          "Product descriptions. We have written the technical descriptions from the cement types on the bags. Please confirm the wording, and tell us how you want SupaImara, DuraStone and Ngamia positioned against each other, since all three are 42.5N.",
          "Standards. The bags carry TZS 727-1 / EAS 18-1 with the TBS mark. Your review notes asked for EN 197-1. We show EN 197-1. Should the TBS standard appear as well?",
          "Projects. We need real project names, locations, short descriptions and photographs for the Our Work in Action section.",
          "Careers. We need names and job titles for the three employee stories.",
          "ISO 9001 certification. Please confirm this is current before launch, as it appears on several pages.",
          "Prices. Please confirm the selling price for each of the seven products.",
        ]}
      />

      <Section
        heading="A Note on the New Website Copy"
        paragraphs={[
          "The new copy removes several specific details that were on the site before: the Mbagala plant, the years of operation, round the clock production, and the number of cement grades. We have made the change exactly as requested. We want to flag that these specifics were the strongest parts of the site for persuading customers and for being found on Google. We are happy either way, but wanted you to make that choice knowingly rather than by accident.",
        ]}
      />
    </Page>
  </Document>
);

const out = resolve(process.cwd(), "docs/camel-cement-website-feedback.pdf");

renderToFile(Doc, out)
  .then(() => console.log(`✔ Wrote ${out}`))
  .catch((error) => {
    console.error("PDF build failed:", error);
    process.exit(1);
  });
