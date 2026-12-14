# Team directory and global network

`content/leadership.ts` is the public professional record. Cards, static profile routes, filters, map membership and statistics derive from it. Portraits retain their existing 720 × 892 proportions, faces and flags. The latest owner-supplied Irteza portrait replaces his previous asset.

## Design inventory

Four concept references were prepared outside Git for directory, profile, network and collaboration sections. Retain Geist, white backgrounds, navy #0d1723, slate #526477, gold #e0ba71 and established gutters. Darker gold #806021 provides accessible links on white. Cards use 12px corners, thin borders, restrained shadows and a small hover lift. Original full portrait framing intentionally replaces neutral square concept placeholders. Existing logo, navigation, services and forms remain.

Directory: breadcrumb, “Our Team”, shared firm-wide introduction, labeled department/country selectors, result count, grouped portrait cards. Profile: back link, portrait and identity, professional overview, expertise, responsibilities and delivery, relevant qualifications/affiliations, contact and adjacent navigation. Cards contain no biographies. Empty evidence sections are omitted.

Departments are separated with headings and divider lines. Healthcare and technology further separate division leadership/consultants from associates/interns using the approved titles. Finance/supply chain associates remain in their own administrative department. These presentation groups do not change anyone’s designation.

Public names abbreviate Muhammad to “M.”, as requested by the owner. Kazim’s public name is “M. Kazim”. Existing IDs, portrait filenames and profile URLs remain stable so previously shared links continue to work.

Network: navy band, requested headline/subtitle, four calculated statistics, local SVG map, selected location panel and keyboard/touch country buttons. White editorial collaboration section and light-gray recruitment band use the supplied copy. Motion runs once for less than five seconds and respects reduced motion.

## Evidence and boundaries

Information comes from owner-supplied descriptions. Public biographies present relevant professional experience first and the intended contribution to one unified international consulting firm second. Personal project histories, former-employer sections and external portfolio links are omitted. No private contacts, CV files or immigration information are copied. Mahin’s LinkedIn is not published. Only Minhal is identified as founder. Thirteen proposed appointments retain their status; junior/intern titles remain accurate. Current study is identified as in progress when explicitly supplied for publication; unfinished qualifications are never presented as completed. No healthcare profile claims U.S. clinical licensure.

Confirmed locations: Minhal and Mahin in Newark, Delaware; Maaz in Virginia; Mohsin in Oklahoma; Adnan and Shahmeer in Riyadh; Irteza, Raza, Mishaal, Areeba and Abuzar in Karachi; Kashan in Kleve; Danyal in Hamburg; Hussain in Kazakhstan; Kazim and Aliza in Pakistan. Country-only profiles do not acquire invented cities. Pins indicate representative cities or countries, not office addresses.

Team links use real static-document navigation, matching the existing inquiry-route handling. Repeated client-side catch-all navigation in the installed Next.js export could otherwise leave an empty main element. Every profile has a physical HTML file; back/forward, direct links and refresh require no server rewrites.

Statistics derive from unique represented countries, listed people including proposed appointments, distinct non-executive departments, and separately configured planned markets. The Philippines never counts as a represented country. These are not employee, registered-office or international-registration counts.

The owner-supplied “Specialized Teams. Coordinated Delivery.” section appears below the directory, with a separate construction estimation team subsection. It describes the wider technical delivery network without adding unlisted people, locations or unsupported headcounts to the map statistics. It uses the existing editorial typography, navy/slate text and light-gray background, with divider lines and a stacked phone layout.

## Adding profiles

Add a unique ID/slug and typed fields in `content/leadership.ts`, an approved portrait, and `order`. Retain proposed status until the owner confirms appointment. Filters, static routes, sitemap and counts update on rebuild. Use country names from `content/world-map.json`; country anchors automatically support new countries in this dataset. Optional confirmed city coordinates/capabilities can be added to `content/network.ts`. New city names automatically appear in profile/map member labels; markers use country anchors unless configured otherwise.

## Missing or unconfirmed information

- Appointment confirmation for thirteen proposed roles, including M. Raza and S. Mishaal Fatima Naqvi.
- Cities for Kazim, Aliza and Hussain; Maaz’s city within Virginia.
- Credential issuers/dates and independent verification of supplied medical/aesthetic qualifications. No U.S. license is asserted.
- Additional relevant qualification details where not supplied.
- Business inbox, commercial domain and final division subdomains.

The owner confirmed Mishaal’s Business Administration / Supply Chain Management degree at Bahria University is completed. No degree abbreviation or award date is inferred. Finance and supply chain contributors share the Finance, Supply Chain & Business Operations department.

Syeda Areeba Hassan joins the proposed healthcare consulting roster with the owner-supplied Psychology BS qualification. Her profile follows the role/expertise/delivery format; personal research and publication histories are omitted. The healthcare group uses the shared Healthcare Management & Consulting department label. No clinical licensure or patient-care availability is implied.

Syed M. Danyal Hasan is listed as proposed Director of Digital Transformation & Business Process Consulting, Hamburg, Germany, for the European market. His owner-confirmed responsibilities and completed Hochschule Harz and NED University qualifications inform the profile. Prior-employer history remains outside the public role-focused profile. Germany’s map overview lists both confirmed cities, Kleve and Hamburg, at a country-level marker; individual member links retain their precise confirmed cities.

Mohsin Raza is listed as proposed Healthcare Operations & Analytics Manager in Oklahoma, United States, within Healthcare Management & Consulting. He appears directly after Dr. Mahin in that department. His reporting line references Mahin’s central team ID and displays her established Director of Healthcare Management title, with a link to her profile. His MBA, Medical Technology bachelor’s qualification, analytics tools and proposed responsibilities follow the owner’s supplied text. The MS in Data Analytics appears in the biography and qualifications as in progress, and the public profile retains the experience/expertise/contribution format without a former-employer history. No city, clinical license or credentialing authority is inferred. Optional reportsTo fields store an array of central team-member IDs rather than duplicate names or titles.

Syed Abuzar is listed as Business Development & Project Delivery Manager, Business Development & Operations, Karachi, Pakistan. The final correction brief marks this appointment as proposed pending founder confirmation. His profile links to both the Founder & CEO and COO through central reporting IDs. The public copy follows the existing company-role format and omits previous individual revenue history. His supplied Computer Science bachelor’s qualification is listed without an invented institution or graduation date. Business development has its own department heading and filter, separate from executive leadership, consulting departments and finance/supply chain operations.

## Unified international team corrections

The final owner-supplied global-team correction brief supersedes the earlier role-only biographies. All 16 existing biographies and responsibility lists use that replacement copy. Names, role titles, departments, IDs, slugs, order, professional bases, reporting IDs, supported expertise, software and completed qualifications are preserved. Abuzar joins the other unconfirmed appointments with a visible Proposed role label; the three confirmed leadership records retain their titles and status.

content/team-editorial.ts centralizes the directory introduction, map heading, professional-base note, assignment scope and nonclinical healthcare scope. Its country list derives from the roster. Network capability summaries describe intended contributions to the same firm; regional market development does not restrict eligible work in other markets or imply registered offices. Map geometry, coordinates, planned-market treatment and dynamic statistics are unchanged.

Profiles identify where each professional is based and show an experience-first Professional Overview. Unconfirmed profiles label their responsibility section Intended Responsibilities & Delivery. Healthcare profiles explicitly describe nonclinical consulting, research, management and operational support, with sensitive information subject to safeguards, permissions and contracts. Proposed card badges also provide accessible descriptions to the card links. No employer names, prior revenue figures or unsupported licenses are introduced into public biographies.
