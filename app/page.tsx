import type { Metadata } from 'next';
import Base64Tool from './components/Base64Tool';

export const metadata: Metadata = {
  title: 'Base64 Encoder/Decoder — Encode and Decode Base64 Strings',
  description: 'Encode text to Base64 or decode Base64 strings instantly. Fast, secure, browser-based Base64 encoding and decoding.',
  keywords: 'base64 encoder, base64 decoder, encode base64, decode base64, base64 converter',
};

const featurePillars = [
  { title: 'Bidirectional conversion', description: 'Encode text to Base64 or decode Base64 back to text with one click.' },
  { title: 'Instant results', description: 'Convert instantly without delays. Copy results with a single click.' },
  { title: 'Privacy-first', description: 'All encoding happens in your browser. Your data never leaves your device.' },
];

const seoContent = [
  {
    title: 'What is Base64 encoding',
    body: [
      'Base64 encoding converts binary data into ASCII text format using 64 characters (A-Z, a-z, 0-9, +, /). This encoding scheme makes binary data safe for transmission over text-based protocols like email, JSON, and URLs. Base64 is not encryption—it is simply a way to represent data.',
      'Web developers use Base64 to embed images directly in HTML or CSS. Data URIs allow images to load without separate HTTP requests, reducing page load times. Small icons and logos work particularly well as Base64-encoded data URIs.',
      'APIs often require Base64 encoding for authentication. Basic authentication headers combine username and password, then encode them in Base64. OAuth tokens and API keys sometimes use Base64 encoding for transmission.',
      'Email attachments rely on Base64 encoding. SMTP protocol handles only text, so binary files must be encoded. Email clients automatically decode Base64 attachments when you download them.',
      'Base64 increases data size by approximately 33%. Three bytes of binary data become four Base64 characters. This overhead is acceptable for small data but significant for large files.',
    ],
  },
  {
    title: 'How Base64 encoding works',
    body: [
      'Base64 encoding groups input data into 3-byte chunks. Each chunk contains 24 bits, which splits into four 6-bit groups. Each 6-bit group maps to one of 64 ASCII characters in the Base64 alphabet.',
      'The Base64 alphabet uses A-Z (values 0-25), a-z (values 26-51), 0-9 (values 52-61), plus sign (value 62), and forward slash (value 63). This character set works reliably across different systems and protocols.',
      'Padding handles input that is not a multiple of three bytes. The equals sign (=) pads the output to ensure proper length. One padding character means the last group had two bytes, two padding characters means one byte.',
      'Decoding reverses the process. Each Base64 character converts back to its 6-bit value. Four characters combine into three bytes of original data. Padding characters are removed during decoding.',
      'URL-safe Base64 variants replace problematic characters. Standard Base64 uses + and / which have special meaning in URLs. URL-safe Base64 substitutes - and _ to avoid conflicts.',
    ],
  },
  {
    title: 'Common Base64 use cases',
    body: [
      'Data URIs embed images and files directly in web pages. Using a [Base64 Encoder] converts image files to text strings that work in src attributes. This technique eliminates separate image requests and speeds up initial page loads.',
      'JSON APIs transmit binary data as Base64 strings. File uploads, image processing, and document handling often require Base64 encoding. APIs cannot handle raw binary in JSON, so Base64 provides a text-safe alternative.',
      'Authentication systems encode credentials for transmission. HTTP Basic Authentication combines username:password, then encodes in Base64. While not secure alone, it works with HTTPS to protect credentials.',
      'Email systems encode attachments using Base64. MIME (Multipurpose Internet Mail Extensions) requires text-safe encoding for binary attachments. Base64 ensures files survive email transmission without corruption.',
      'Configuration files store binary data as Base64 text. Certificates, keys, and encrypted data often appear as Base64 in config files. This encoding makes binary data easy to copy, paste, and version control.',
    ],
  },
  {
    title: 'Best practices for Base64',
    body: [
      'Use Base64 for small data only. The 33% size increase becomes problematic for large files. Images over 10KB should load as separate files rather than Base64 data URIs. Large Base64 strings slow page parsing.',
      'Combine Base64 with compression when possible. Compress data before encoding to reduce the size penalty. Gzip compression works well with Base64-encoded content in HTTP responses.',
      'Cache Base64-encoded resources appropriately. Data URIs cannot be cached separately from their containing document. Separate image files benefit from browser caching, while inline Base64 does not.',
      'Validate Base64 strings before decoding. Invalid characters or incorrect padding cause decoding errors. Check string format and length before attempting to decode to avoid crashes.',
      'Consider alternatives for large binary data. Modern APIs support multipart/form-data for file uploads. Binary protocols like gRPC handle binary data more efficiently than Base64-encoded JSON.',
    ],
  },
];

const faqs = [
  { question: 'Is Base64 encoding secure?', answer: 'No. Base64 is encoding, not encryption. Anyone can decode Base64 strings. Use encryption (like AES) if you need security.' },
  { question: 'Why does Base64 make data larger?', answer: 'Base64 uses 4 characters to represent 3 bytes of data, increasing size by about 33%. This is the cost of text-safe encoding.' },
  { question: 'Can I encode files?', answer: 'This tool encodes text. For files, you would need to read the file as binary data first, which requires different handling.' },
  { question: 'What is the = padding for?', answer: 'Padding ensures Base64 output length is a multiple of 4. It indicates how many bytes were in the final group.' },
];

export default function Home() {
  return (
    <div className="bg-grid-slate min-h-screen">
      <header className="border-b border-white/10 bg-slate-950/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex flex-col gap-1">
            <a className="text-2xl font-semibold tracking-tight text-white" href="/">Base64 Encoder/Decoder</a>
            <p className="text-sm text-slate-400">Encode and decode Base64 strings</p>
          </div>
          <nav className="flex items-center gap-4 text-sm text-slate-300">
            <a className="transition hover:text-white" href="/">Home</a>
            <a className="transition hover:text-white" href="mailto:support@lightning.studio">Support</a>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
        <Base64Tool />
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {featurePillars.map((pillar) => (
            <div key={pillar.title} className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
              <h3 className="mb-2 text-lg font-semibold text-white">{pillar.title}</h3>
              <p className="text-sm leading-relaxed text-slate-300">{pillar.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 space-y-12">
          <h2 className="text-3xl font-semibold text-white">In-depth guide</h2>
          {seoContent.map((section) => (
            <div key={section.title}>
              <h3 className="mb-4 text-xl font-semibold text-white">{section.title}</h3>
              <div className="space-y-4">
                {section.body.map((paragraph, idx) => {
                  const linkMatch = paragraph.match(/\[Base64 Encoder\]/);
                  if (linkMatch) {
                    const parts = paragraph.split('[Base64 Encoder]');
                    return (
                      <p key={idx} className="leading-relaxed text-slate-300">
                        {parts[0]}
                        <a href="https://toolsvana.com/tool/base64-encoder" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors underline decoration-cyan-400/30 hover:decoration-cyan-300">Base64 Encoder</a>
                        {parts[1]}
                      </p>
                    );
                  }
                  return <p key={idx} className="leading-relaxed text-slate-300">{paragraph}</p>;
                })}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16">
          <h2 className="mb-8 text-3xl font-semibold text-white">Frequently asked questions</h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
                <h3 className="mb-2 text-lg font-semibold text-white">{faq.question}</h3>
                <p className="text-sm leading-relaxed text-slate-300">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <footer className="mt-16 border-t border-white/10 bg-slate-950/80 py-8 text-center text-sm text-slate-400">
        <p>All processing happens locally in your browser. Powered by Lightning Studio.</p>
      </footer>
    </div>
  );
}
