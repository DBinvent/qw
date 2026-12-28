import {
  ArrowRight,
  Clock,
  GitBranch,
  HeartHandshake,
  Inbox,
  KeyRound,
  Link,
  ListChecks,
  type LucideIcon,
  Network,
  ScrollText,
  ShieldCheck,
  UserPlus,
} from 'lucide-react'
import { ABSTRACT_URL } from '@/lib/links'

type Point = {
  /**
   * The card's anchor: knownby.work/#<id> scrolls to it, and its icon links
   * there so the URL can be copied and shared. Spelled out, not derived from
   * the title, so a reworded title does not break links already shared.
   */
  id: string
  icon: LucideIcon
  title: string
  desc: string
  tag: string
  /** Set on the one card that leads somewhere; see the note on "How to join". */
  href?: string
  cta?: string
  /** The headline point: spans the full row, above the 3 x 3 grid. */
  featured?: boolean
}

const points: Point[] = [
  {
    // First and full width because it is the reason the rest exists: when
    // text costs nothing to generate, a profile proves nothing, and the only
    // signal left is a person who signs their name to it. Careful with the
    // claim - an AI model may be a party to a contract (NIP-QW01) and earns a
    // record the same way; what carries no weight is unsigned volume.
    id: 'no-ai-slop',
    icon: HeartHandshake,
    title: 'No AI slop: work recommended by people you know',
    desc: 'Generated profiles, reviews and portfolios now cost nothing to make, so volume proves nothing. Nothing reaches you here on volume: a match travels only through your contacts and theirs, along introductions people signed, and it ranks by completed work a counterparty countersigned - never by what anyone wrote about themselves. A model can write a flawless CV; it cannot get a friend of a friend to sign that they worked with it.',
    tag: 'Trust network, not content',
    featured: true,
  },
  {
    id: 'shortlist',
    icon: ListChecks,
    title: 'Post a need, get a shortlist',
    desc: 'A demand says what you need; a proposal says what you offer. Post either one, and the network walks your contact graph to pair it with the opposite kind, then returns a ranked shortlist - ordered by the weights and filters you set on your own device, never on a server.',
    tag: 'Matched on your device',
  },
  {
    id: 'quant',
    icon: Clock,
    title: 'Quant: a unit, not a currency',
    desc: '1 Quant = a quarter hour of work at minimum qualification. It denominates value on a contract but has no ledger of its own - what you hold is your counterparties’ signed records, not a balance.',
    tag: 'Time-denominated',
  },
  {
    id: 'web-of-trust',
    icon: Network,
    title: 'Web of trust, from completed work',
    desc: 'Reputation isn’t a separate score - it emerges from the job lifecycle itself. Trust is domain-specific and computed locally by each participant, with no global credit score.',
    tag: 'Local & subjective',
  },
  {
    id: 'no-blockchain',
    icon: ShieldCheck,
    title: 'No blockchain needed',
    desc: 'Every contract is bilateral and both parties sign, so omission is provable by production, not by gap analysis. No consensus, no mining, no validator set, no gas token.',
    tag: 'Detection over prevention',
  },
  {
    id: 'signed-records',
    icon: ScrollText,
    title: 'Signed records, no consensus',
    desc: 'Contribution records are Verifiable Credentials, dual-indexed under both parties’ keys and checked against a publication window - omission is detectable within hours, not assumed absent.',
    tag: 'W3C VC',
  },
  {
    id: 'cascade-block',
    icon: GitBranch,
    title: 'Sybil resistance via cascade block',
    desc: 'Trust flows down a signed chain; a block propagates up it. Behind any bot farm sits a limited number of real signing accounts - find and block those, and the farm falls with them.',
    tag: 'Social, not algorithmic',
  },
  {
    id: 'offline',
    icon: Inbox,
    title: 'Neither side has to be online',
    desc: 'No step of a contract needs the counterparty - or a network - reachable at the moment you take it; each one is composed and signed from what you already hold. Relays carry the signed records on to the other side whenever their client next wakes.',
    tag: 'Store and forward',
  },
  {
    id: 'identity',
    icon: KeyRound,
    title: 'did:key / did:web + Nostr',
    desc: 'Identity is a keypair, not an account with a provider. Storage and transport run over Nostr relays; a client is a thin signing device - the same model Signal uses for messages.',
    tag: 'No central server',
  },
  {
    id: 'how-to-join',
    icon: UserPlus,
    title: 'How to join',
    desc: 'No gate and no waiting list - install the app, let it generate a keypair, and you are in. Your invite link works anywhere you can post a URL, and someone who follows it arrives as a first-degree contact instead of a stranger several hops away.',
    tag: 'Open, not invite-only',
    // The only card with a href: the others state a property, this one is an
    // instruction, and "you are in" invites the obvious follow-up question of
    // what exactly you install. /join answers it, including what does not
    // exist yet.
    href: '/join',
    cta: 'Read the joining guide',
  },
]

export function Architecture() {
  return (
    <section id="architecture" className="relative scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">How it works</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            A contribution graph, not a ledger
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Every contract runs the same lifecycle - <span className="text-foreground">Job Request → Acceptance →
            Milestones → Completion → Multi-party Sign</span> - and each signed contract is itself a trust
            relationship. If Alice and Bob completed a job, Alice trusts Bob in that domain; Carol can walk the
            chain from Alice to evaluate Bob without a central authority computing anything on her behalf.
          </p>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {points.map((p) => (
            // The tile is a div, and its two possible links sit inside it: the
            // icon, which links to the tile's own anchor for sharing, and the
            // CTA on the one card with a href. An <a> cannot contain another
            // <a>, so that card is no longer a link end to end; its CTA
            // stretches an ::after over the tile instead, which keeps the whole
            // tile clickable, and the icon sits above that layer (z-10).
            // scroll-mt clears the 4rem sticky header; target: marks the card
            // a shared link landed on.
            <div
              key={p.id}
              id={p.id}
              className={`group relative scroll-mt-24 bg-card p-6 transition-colors hover:bg-secondary/60 target:bg-secondary/60 target:ring-1 target:ring-inset target:ring-primary/50${
                p.featured ? ' sm:col-span-2 lg:col-span-3 sm:p-8' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <a
                  href={`#${p.id}`}
                  aria-label={`Link to this point: ${p.title}`}
                  title="Link to this point"
                  className="group/anchor relative z-10 flex size-10 items-center justify-center rounded-lg border border-border bg-secondary text-primary transition-colors group-hover:border-primary/40 hover:border-primary hover:bg-primary/10 focus-visible:border-primary focus-visible:outline-none"
                >
                  {/* The icon turns into a link glyph on hover or focus, the
                      only hint that it is a link and not decoration. */}
                  <p.icon className="size-5 group-hover/anchor:hidden group-focus-visible/anchor:hidden" />
                  <Link className="hidden size-5 group-hover/anchor:block group-focus-visible/anchor:block" />
                </a>
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{p.tag}</span>
              </div>
              <h3
                className={`mt-5 font-semibold text-foreground ${p.featured ? 'text-lg sm:text-xl' : 'text-base'}`}
              >
                {p.title}
              </h3>
              <p
                className={`mt-2 leading-relaxed text-muted-foreground ${p.featured ? 'max-w-3xl text-sm sm:text-base' : 'text-sm'}`}
              >
                {p.desc}
              </p>
              {p.href ? (
                <a
                  href={p.href}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary after:absolute after:inset-0"
                >
                  {p.cta}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </a>
              ) : null}
            </div>
          ))}
        </div>

        <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
          Full design rationale - platform selection, mobile architecture, data model, privacy, and legal framing
 - lives in{' '}
          <a
            href={ABSTRACT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-primary/80"
          >
            abstract.md
          </a>
          .
        </p>
      </div>
    </section>
  )
}
