/**
 * Renders the August 2026 design update report to a clean PDF for the client.
 *
 * Deliberately plain, and written in simple technical English: short sentences,
 * active voice, one idea per sentence, no jargon that a marketing reader would
 * have to look up. An H1, H2 section headings, body text and bullets. Nothing
 * else.
 *
 * Run: npx tsx scripts/build-design-report-pdf.tsx
 */
import {
  renderToFile,
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";
import { resolve } from "path";

const BRAND_GREEN = "#06773d";

const styles = StyleSheet.create({
  page: {
    paddingTop: 64,
    paddingBottom: 64,
    paddingHorizontal: 64,
    fontSize: 11,
    lineHeight: 1.6,
    color: "#231f20",
    fontFamily: "Helvetica",
  },
  h1: {
    fontSize: 24,
    fontFamily: "Helvetica-Bold",
    marginBottom: 6,
    color: BRAND_GREEN,
  },
  intro: {
    fontSize: 11,
    color: "#5a5c62",
    marginBottom: 26,
  },
  h2: {
    fontSize: 14,
    fontFamily: "Helvetica-Bold",
    marginTop: 22,
    marginBottom: 8,
    color: BRAND_GREEN,
  },
  body: {
    marginBottom: 8,
  },
  item: {
    marginBottom: 6,
    paddingLeft: 12,
  },
});

const Section = ({
  heading,
  paragraphs = [],
  items = [],
}: {
  heading: string;
  paragraphs?: string[];
  items?: string[];
}) => (
  <View wrap={false}>
    <Text style={styles.h2}>{heading}</Text>
    {/* Keyed by index: several bullets share an opening phrase, and a
        truncated-text key silently collides. */}
    {paragraphs.map((p, index) => (
      <Text key={index} style={styles.body}>
        {p}
      </Text>
    ))}
    {items.map((i, index) => (
      <Text key={index} style={styles.item}>
        {"•  "}
        {i}
      </Text>
    ))}
  </View>
);

const Doc = (
  <Document
    title="Camel Cement Website - Design Update, August 2026"
    author="Camel Cement Website Team"
  >
    <Page size="A4" style={styles.page}>
      <Text style={styles.h1}>Camel Cement Website</Text>
      <Text style={styles.intro}>
        Design update. A list of the changes made after the marketing team
        review. 18 August 2026.
      </Text>

      <Section
        heading="What You Asked For"
        items={[
          "Add some green to the website. About 15 percent.",
          "Do not let the website look like the Amsons Group website.",
          "Make the cards look better. They looked machine-made.",
          "Keep the words and the content as they are.",
        ]}
      />

      <Section
        heading="The Main Problem We Found"
        paragraphs={[
          "Before we changed the design, we found a fault in the website code. All the section headings were shown at the size of normal text. They were also not bold. The design asked for large bold headings. A software conflict removed the heading size before the page was shown.",
          "This fault affected every section heading on every page. It also affected the small labels above the headings and the introduction paragraphs.",
          "This is why the pages felt flat. No heading told the reader that a new section had started. The cards were then the only strong shapes on the page, so the cards looked too heavy.",
          "We repaired the fault. All headings, labels and introduction paragraphs now show at their correct size. This is the single largest visual improvement in this update.",
        ]}
      />

      <Section
        heading="Green Is Back on the Website"
        paragraphs={[
          "We use the official brand green, 06773d, from your colour sheet. Green now covers about 15 percent of the design.",
          "Green is a support colour. It is not the main colour of the website. This is what keeps the website different from the Amsons Group website.",
        ]}
        items={[
          "Green is used for: the small labels above each section heading, the short line beside them, the rule above each feature block, tick marks, quality and certification marks, product application tags, and the line above the footer.",
          "Each page now ends with a deep green band. This gives a strong block of green without a large flat green page area.",
          "Green is not used for the top menu bar. The menu bar stays black.",
          "Green is not used for a full green page background.",
          "Green is not used for the main buttons. Buttons stay yellow and black.",
          "We checked the colour for readability. The green passes the international AA readability standard on white. The Amsons green does not.",
        ]}
      />

      <Section
        heading="New Product Cards"
        items={[
          "Each bag now sits on a soft panel in its own product colour. Seven products now look like seven products, not seven white boxes.",
          "The strength class, for example 42.5N, is now printed large in the product colour. This is the first thing a builder or engineer looks for.",
          "The coloured strip along the top of the card has been removed.",
          "The list of uses is now shown as small tags. A reader can scan them. Before, they were a line of text.",
          "Each card now has one main button, Add to Cart. View Details and Calculate are now text links. Two equal buttons made the card look like a template.",
        ]}
      />

      <Section
        heading="New Look for the Feature Sections"
        paragraphs={[
          "The website used the same card in more than one hundred places. It was a white box, a thin border, a soft shadow, and a small icon in a rounded square. This is the most common machine-made block on the internet today. The Amsons Group website uses the same block.",
          "We removed that block from the main feature sections.",
        ]}
        items={[
          "There is no box, no border and no shadow.",
          "Each item now has a green rule above it, a set number, a heading and the text.",
          "This was applied to: Why Customers Choose Camel Cement, the product range introduction, the About page values, What Makes Us Different, the Quality Policy commitments, the six quality steps, the Careers sections and the Sustainability focus areas.",
          "Because there is no box, the items no longer stretch to an equal height. The uneven empty space at the bottom of the old cards is gone.",
        ]}
      />

      <Section
        heading="One Set of Corners and Shadows"
        items={[
          "The website used eight different corner roundings. It now uses one small set. 62 hand-written corner values were replaced.",
          "Card shadows are now very light. A card only lifts when the mouse moves over it. Cement is a flat, solid material, and the design now reflects that.",
          "The 24 small icon squares that were pale yellow are now green.",
        ]}
      />

      <Section
        heading="Layout Fixes"
        items={[
          "The product grid showed seven products in three columns. This left the last product alone beside a large empty space. On wide screens the grid now shows four columns.",
          "On the home page, the same small label, Quality You Can Build On, was used above two different sections. The second one is now Standards and Certification.",
        ]}
      />

      <Section
        heading="Google Analytics"
        paragraphs={[
          "The Google tag G-TJG6KE2W0Z is now installed. It loads on every page of the website.",
          "Please note: the tag is active on the development version. Your web team must also add the same ID to the live hosting settings before it records visits to the public website.",
        ]}
      />

      <Section
        heading="Words and Content"
        paragraphs={[
          "No page text was changed. The only exception is the one repeated section label named above. All product descriptions, the Quality Policy and all page copy remain exactly as approved.",
        ]}
      />

      <Section
        heading="Checks Completed"
        items={[
          "The code passes the type check with no errors.",
          "The code passes the style check with no errors.",
          "The website builds with no errors.",
          "All 13 main pages were opened and checked in a browser.",
        ]}
      />

      <Section
        heading="What We Still Need From You"
        items={[
          "Dealer details. Phone numbers, addresses, opening hours and stocked products for the ten dealers.",
          "Project photographs. The project section repeats the same delivery truck photograph, because we have no project pictures yet.",
          "Employee names and job titles for the Careers page stories.",
          "Confirmation that the ISO 9001 certificate is current.",
          "The selling price for each of the seven products.",
        ]}
      />
    </Page>
  </Document>
);

const out = resolve(
  process.cwd(),
  "docs/camel-cement-design-update-report.pdf"
);

renderToFile(Doc, out)
  .then(() => console.log(`✔ Wrote ${out}`))
  .catch((error) => {
    console.error("PDF build failed:", error);
    process.exit(1);
  });
