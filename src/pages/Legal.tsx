import Layout from "@/components/layout/Layout";
import { useLanguage } from "@/i18n/LanguageContext";

const Legal = () => {
  const { t } = useLanguage();
  const l = t.legal;

  const sections = [
    {
      title: l.editor.title,
      content: (
        <>
          <p className="text-muted-foreground mb-4" dangerouslySetInnerHTML={{ __html: l.editor.content }} />
          <p className="text-muted-foreground" dangerouslySetInnerHTML={{ __html: l.editor.address }} />
        </>
      ),
    },
    {
      title: l.director.title,
      content: <p className="text-muted-foreground">{l.director.content}</p>,
    },
    {
      title: l.hosting.title,
      content: <p className="text-muted-foreground" dangerouslySetInnerHTML={{ __html: l.hosting.content }} />,
    },
    {
      title: l.ip.title,
      content: (
        <>
          <p className="text-muted-foreground mb-4">{l.ip.p1}</p>
          <p className="text-muted-foreground">{l.ip.p2}</p>
        </>
      ),
    },
    {
      title: l.data.title,
      content: (
        <>
          <p className="text-muted-foreground mb-4">{l.data.p1}</p>
          <p className="text-muted-foreground mb-4" dangerouslySetInnerHTML={{ __html: l.data.p2 }} />
          <p className="text-muted-foreground" dangerouslySetInnerHTML={{ __html: l.data.p3 }} />
        </>
      ),
    },
    {
      title: l.cookies.title,
      content: (
        <>
          <p className="text-muted-foreground mb-4">{l.cookies.p1}</p>
          <p className="text-muted-foreground">{l.cookies.p2}</p>
        </>
      ),
    },
    {
      title: l.liability.title,
      content: (
        <>
          <p className="text-muted-foreground mb-4">{l.liability.p1}</p>
          <p className="text-muted-foreground">{l.liability.p2}</p>
        </>
      ),
    },
    {
      title: l.law.title,
      content: <p className="text-muted-foreground">{l.law.content}</p>,
    },
  ];

  return (
    <Layout>
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-navy mb-8 animate-slide-up">
              {l.title}
            </h1>

            <div className="prose prose-slate max-w-none">
              {sections.map((section, index) => (
                <div
                  key={index}
                  className="bg-card rounded-xl p-8 shadow-card mb-8 animate-slide-up"
                  style={{ animationDelay: `${(index + 1) * 50}ms` }}
                >
                  <h2 className="font-serif text-2xl font-bold text-navy mb-4">{section.title}</h2>
                  {section.content}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Legal;
