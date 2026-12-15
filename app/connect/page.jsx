// CA Mitra Connect, from the Connect content document, edited to the master blueprint's nine sections
// (600–900 words). The community is not live: every feature is described as planned, the form registers
// interest only, and the wireframe and example post are illustrative.
import JsonLd from '@/components/JsonLd'
import LazyForm from '@/components/forms/LazyForm'
import { ConnectPreview } from '@/components/art'
import { Audience } from '@/components/blocks'
import { Actions, Btn, Cards, Chips, Facts, Faq, FinalCta, Head, Note, PageHero, Section, Split, Status, Steps } from '@/components/ui'
import { BRAND } from '@/lib/site'
import { graph, pageMeta, webPage } from '@/lib/seo'

const PATH = '/connect/'
const TITLE = 'CA Mitra Connect | Chartered Accountant Community'
const DESC = 'Join the free CA Mitra community for professional discussions, private messaging, project collaboration, CA jobs, articleship and student learning.'
const CRUMBS = [{ name: 'Home', href: '/' }, { name: 'CA Mitra Connect', href: PATH }]
export const metadata = pageMeta({ title: TITLE, description: DESC, path: PATH })

const MEMBERS = [
  ['Building2', 'CA Firms', 'Represent your practice, post eligible work requirements and recruit talent.'],
  ['UserCheck', 'Chartered Accountants', 'Exchange technical insights and connect with peers.'],
  ['Users', 'Firm Employees', 'Discuss practical workflows and develop professional skills.'],
  ['GraduationCap', 'CA Students & Aspirants', 'Join study discussions, ask doubts and explore the qualification pathway.'],
  ['BookOpen', 'Article Trainees', 'Learn from peers and seek guidance on practical training.'],
  ['Briefcase', 'Accounting Professionals', 'Share experience and discover suitable opportunities.'],
]

const CHANNELS = [
  ['general', 'Introductions, announcements, general discussions'],
  ['taxation', 'GST, income tax, TDS, international taxation'],
  ['audit', 'Statutory, internal and bank audit'],
  ['accounting', 'Bookkeeping, financial reporting, accounting standards'],
  ['technology', 'AI, accounting software, ERP and automation'],
  ['projects', 'Work requirements, available professionals, peer support'],
  ['careers', 'CA jobs, articleship, internships'],
  ['students', 'Foundation, Intermediate, Final, study groups'],
]

const MESSAGING = ['One-to-One Messages', 'Message Requests', 'Reply, Mute, Block & Report', 'Optional Contact Sharing', 'Notification Controls']

const COLLABORATION = [
  ['Post a requirement', 'Scope, skills, timeline and eligibility, without client information.'],
  ['Discover professionals', 'Review relevant profiles and expressions of interest.'],
  ['Connect privately', 'Discuss responsibilities, confidentiality and terms.'],
  ['Collaborate responsibly', 'Proceed only with appropriate qualifications and safeguards.'],
]

const EXAMPLE_POST = [
  ['Requirement', 'GST reconciliation support'],
  ['Posted by', 'Example CA firm'],
  ['Skills', 'GST, Excel, accounting'],
  ['Work format', 'Remote, subject to confidentiality requirements'],
  ['Commercial terms', 'Discuss privately'],
]

const SAFETY = [
  ['BadgeCheck', 'Accurate Identities', 'Correct role labels; verified status shown only after checks.'],
  ['FolderLock', 'Confidentiality', 'Never post client records, PAN, Aadhaar, tax returns or bank statements.'],
  ['Scale', 'Professional Independence', 'No prohibited solicitation, misleading claims or unauthorised regulated services.'],
  ['Users', 'Respectful Conduct', 'No harassment, spam, impersonation or bulk messaging.'],
  ['ShieldCheck', 'Student Safeguards', 'Age-appropriate participation and guardian consent where required.'],
  ['CircleAlert', 'Reporting', 'Report suspicious messages, misleading listings and inappropriate conduct.'],
]

const FAQS = [
  ['Is CA Mitra Connect free?', 'Yes. Basic membership is intended to be free. Optional software, coaching and specialised services are separate and never required.'],
  ['Who can join the CA professional community?', 'Chartered Accountants, firms, employees, accounting professionals, students and aspiring CAs can register interest, subject to eligibility and community rules.'],
  ['Will my phone number be visible?', 'No. Phone numbers are intended to stay hidden from other members by default. You can choose to share contact details in a private conversation.'],
  ['Can I post work requirements or projects?', 'Yes, on the planned collaboration board. Assignments must meet qualification, confidentiality and professional conduct requirements.'],
  ['Can firms post jobs and articleship vacancies?', 'Yes. Recruitment posts are part of the planned community and Careers integration. Employers remain responsible for accurate listings and selection.'],
  ['Is CA Mitra Connect affiliated with ICAI?', 'No. CA Mitra is an independent initiative by Arquette Digital and does not provide official ICAI registration, recognition or accreditation.'],
]

export default function Connect() {
  return (
    <>
      <JsonLd data={graph(webPage({ path: PATH, name: TITLE, description: DESC, crumbs: CRUMBS }))} />

      <PageHero
        crumbs={CRUMBS}
        eyebrow="CA Mitra Connect · Chartered Accountant community"
        title="Your Professional CA Community. Connected."
        lead="A free community for Chartered Accountants, CA firms, their teams, accounting professionals and students. Join topic-based discussions, ask questions, explore work and career opportunities, and message members privately without showing your mobile number."
        actions={<><Btn href="#register" event="join_community_click" eventParams={{ placement: 'connect_hero' }}>Register Your Interest — Free</Btn><Btn href="#channels" variant="outline" arrow={false}>Explore the Community</Btn></>}
        foot={<><Status kind="planned">Launching soon · free membership planned</Status><span>{BRAND.tagline}</span></>}
        art={<ConnectPreview />}
      />

      <Section id="members">
        <Head eyebrow="Who can join?" title="A Community Built Around Your Profession." lead="Professional conversations shouldn’t disappear into scattered group chats. Whether you manage a practice or are preparing for your first CA examination, there’s a place for you." />
        <Audience items={MEMBERS} />
      </Section>

      <Section id="channels" tone="mist">
        <Head eyebrow="Topic-based channels" title="Find Your Channels. Join the Conversation." lead="Follow the subjects that matter to you and reply in threads so useful discussions stay easy to find. Regional channels will follow, starting with Bangalore." />
        <ul className="channels">
          {CHANNELS.map(([name, text]) => <li key={name} className="channel rv"><strong>{name}</strong><p>{text}</p></li>)}
        </ul>
        <Note>Advice shared in the community must be evaluated independently. Client-specific information never belongs in public channels.</Note>
      </Section>

      <Section id="messaging">
        <Head eyebrow="Private messaging" title="Private Conversations. Your Contact Details Stay Yours." lead="Move a useful discussion into a one-to-one conversation through a message request. Members connect by profile or username; personal contact details stay hidden unless you choose to share them." />
        <Chips items={MESSAGING} />
        <Note>Planned group chats and attachments will follow, subject to security controls.</Note>
      </Section>

      <Section id="collaboration" tone="mist">
        <Split media={(
          <figure className="post-card rv">
            <figcaption>Illustrative community post, not an active project</figcaption>
            <Facts rows={EXAMPLE_POST} />
          </figure>
        )}>
          <Head eyebrow="Project collaboration" title="Work Together. Solve Problems Together." lead="Need extra capacity in a busy period? The planned collaboration board connects requirements with members who can help, and lets members show they’re available for work." />
          <div className="steps-stack"><Steps label="How collaboration works" items={COLLABORATION} /></div>
        </Split>
        <Note>Regulated assignments are reserved for appropriately authorised professionals; registered trainees must follow applicable training restrictions.</Note>
      </Section>

      <Section id="careers">
        <Head eyebrow="Jobs and articleship" title="Find Talent. Discover Career Opportunities." lead="Firms will post job openings and articleship vacancies once, and they’ll appear in the relevant community channel and CA Mitra Careers. Candidates talk to employers privately." />
        <Chips items={['CA Jobs', 'Accounting & Finance Roles', 'Articleship', 'Internships', 'Private Hiring Conversations']} />
        <Note>CA Mitra does not guarantee placement or selection.</Note>
        <Actions><Btn href="/careers/" variant="outline">Explore Careers & Articleship</Btn></Actions>
      </Section>

      <Section id="students" tone="mist">
        <Head eyebrow="Study groups" title="Study Together. Learn From the Profession." lead="From Foundation to Final, find peers, discuss concepts, share lawful learning resources and get guidance from experienced professionals, alongside formal education and official ICAI study material." />
        <Chips items={['CA Foundation', 'CA Intermediate', 'CA Final', 'Articleship Guidance', 'Study Groups & Mentorship']} />
        <Actions><Btn href="/academy/" variant="outline">Explore CA Mitra Academy</Btn></Actions>
      </Section>

      <Section id="guidelines">
        <Head eyebrow="Free membership and community guidelines" title="Free to Join. Built on Professional Trust." lead="Profiles, discussions, private messaging, work requirements and recruitment posts are intended to be free. A useful community depends on respectful conduct, accurate identities and responsible information sharing." />
        <Cards variant="flat" items={SAFETY} />
      </Section>

      <Section id="register" tone="mist">
        <div className="practice-demo">
          <div>
            <Head eyebrow="Register your interest" title="Be Part of the Founding Community." lead="Share your details to receive launch updates and information about community access." />
            <div className="steps-stack"><Steps label="How joining will work" items={[['Register', 'Create an account when registration opens.'], ['Choose your role', 'Select your professional or student category.'], ['Join channels', 'Follow topics that match your interests.']]} /></div>
          </div>
          <div className="form-card rv">
            <LazyForm form="connect" footnote="Registering interest does not create an active account. Community access will be announced when available." />
          </div>
        </div>
      </Section>

      <Faq items={FAQS} />

      <FinalCta
        eyebrow="CA Mitra Connect"
        title="Your Profession Deserves a Place to Connect."
        text="Join the founding community and help shape a more connected accounting profession."
        actions={<Btn href="#register" event="join_community_click" eventParams={{ placement: 'connect_final' }}>Register Your Interest — Free</Btn>}
        note="An initiative by Arquette Digital · camitra.in"
      />
    </>
  )
}
