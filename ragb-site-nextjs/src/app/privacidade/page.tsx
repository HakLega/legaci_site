import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import BrandWordmark from "../../components/brand-wordmark";
import MobileNavigation from "../../components/mobile-navigation";
import { site } from "../../data/site";
import styles from "./privacidade.module.css";

const navigation = [
  { href: "/#sobre", label: "Sobre" },
  { href: "/servicos", label: "Serviços" },
  { href: "/#processo", label: "Como trabalhamos" },
];

const pageTitle = "Política de Privacidade | Leggare";
const pageDescription =
  "Minuta da Política de Privacidade da Leggare: informações sobre dados tratados em contatos, finalidades, direitos e canais de atendimento.";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: pageDescription,
  alternates: { canonical: "/privacidade" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/privacidade",
    siteName: site.name,
    title: pageTitle,
    description: pageDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/opengraph-image"],
  },
};

export default function PrivacyPage() {
  return (
    <div className={styles.page}>
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="/" aria-label="Leggare, início"><BrandWordmark /></a>
          <nav className="desktop-nav" aria-label="Navegação principal">
            {navigation.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
            <a className="button button-small" href="/contato">Fale com a Leggare <ArrowRight aria-hidden="true" /></a>
          </nav>
          <MobileNavigation items={navigation} />
        </div>
      </header>

      <main id="conteudo">
        <section className={styles.hero} aria-labelledby="privacy-title">
          <div className="container">
            <p className={styles.eyebrow}>Privacidade e transparência</p>
            <h1 className={styles.title} id="privacy-title">Política de Privacidade</h1>
            <p className={styles.intro}>
              Esta página explica como os dados enviados à Leggare por seus canais de contato são tratados.
            </p>
          </div>
        </section>

        <div className={`container ${styles.content}`}>
          <aside className={styles.draft} role="note">
            <strong>Minuta para revisão societária e operacional.</strong> Os dados de identificação da controladora, os critérios de retenção e os mecanismos e destinos de transferências internacionais estão pendentes de confirmação. Esta versão não os presume.
          </aside>

          <section className={styles.section}>
            <h2>1. Quem trata os dados</h2>
            <p>A atividade é conduzida sob a marca Leggare. A razão social, o CNPJ e os dados completos da pessoa jurídica controladora devem ser inseridos após revisão societária, antes da aprovação final desta política.</p>
          </section>

          <section className={styles.section}>
            <h2>2. Quais dados podem ser tratados</h2>
            <p>Quando você envia uma solicitação pelo formulário, podemos tratar nome, empresa, telefone, e-mail, estado, cidade, assunto e o conteúdo da mensagem, conforme os campos preenchidos. A plataforma também pode processar dados técnicos necessários à entrega e à proteção do serviço, como endereço IP, informações do navegador, registros de acesso e sinais da verificação de segurança.</p>
            <p>Se você optar por continuar pelo WhatsApp, os dados preenchidos são inseridos na mensagem que será aberta no serviço. O envio ocorre quando você decide encaminhá-la pelo WhatsApp.</p>
          </section>

          <section className={styles.section}>
            <h2>3. Para que usamos os dados</h2>
            <ul>
              <li>receber, compreender e responder à sua solicitação;</li>
              <li>dar continuidade ao contato comercial e avaliar o projeto apresentado;</li>
              <li>proteger o formulário contra envios automatizados, fraude e abuso;</li>
              <li>manter a segurança, disponibilidade e funcionamento do site e dos canais de contato.</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>4. Bases legais consideradas</h2>
            <p>Para responder a uma solicitação e conduzir tratativas iniciadas por você, a base legal considerada é a realização de procedimentos preliminares relacionados a contrato, a pedido do titular, conforme o art. 7º, V, da Lei Geral de Proteção de Dados Pessoais. O tratamento necessário à segurança e à prevenção de abuso poderá considerar o legítimo interesse, após avaliação documentada de necessidade, expectativa e balanceamento. Essa avaliação interna ainda deve ser concluída e aprovada.</p>
          </section>

          <section className={styles.section}>
            <h2>5. Fornecedores e compartilhamento</h2>
            <p>Para operar os canais digitais, dados técnicos ou enviados podem ser tratados por fornecedores de hospedagem e entrega do site (Vercel), segurança e verificação automatizada (Cloudflare Turnstile), e-mail corporativo e processamento de mensagens (Microsoft 365 e Microsoft Graph) e, se você escolher esse canal, WhatsApp. A função de cada fornecedor, os dados acessados e os termos aplicáveis devem ser confirmados na revisão dos contratos e configurações vigentes.</p>
            <p>Não usamos os dados do formulário para publicidade comportamental nesta página. O compartilhamento deve se limitar ao necessário para atender à solicitação, operar os serviços e cumprir obrigações legais, conforme aplicável.</p>
          </section>

          <section className={styles.section}>
            <h2>6. Transferências internacionais</h2>
            <p>Alguns fornecedores podem tratar ou armazenar dados fora do Brasil. Os países ou destinos envolvidos, os fornecedores aplicáveis a cada operação e o mecanismo válido de transferência internacional estão pendentes de mapeamento e validação. Esta minuta não afirma um destino nem um mecanismo específico; essas informações devem ser completadas antes da aprovação final.</p>
          </section>

          <section className={styles.section}>
            <h2>7. Armazenamento e retenção</h2>
            <p>Os dados são mantidos pelo tempo necessário para atender à solicitação, dar continuidade às tratativas e cumprir obrigações aplicáveis. O prazo ou critério operacional de retenção, inclusive para mensagens e registros técnicos, está pendente de definição e aprovação. Quando deixarem de ser necessários, os dados serão eliminados ou anonimizados, ressalvadas hipóteses legais de conservação.</p>
          </section>

          <section className={styles.section}>
            <h2>8. Segurança</h2>
            <p>São utilizados controles técnicos e organizacionais compatíveis com a operação, incluindo validação de dados, verificação antiautomação, campo de honeypot e acesso restrito às credenciais de integração. Nenhuma medida elimina todos os riscos; incidentes serão avaliados e tratados conforme a legislação aplicável e os procedimentos internos que vierem a ser formalizados.</p>
          </section>

          <section className={styles.section}>
            <h2>9. Seus direitos</h2>
            <p>Nos termos da legislação aplicável, você pode solicitar confirmação da existência de tratamento, acesso, correção, informações sobre compartilhamento e demais direitos previstos na LGPD. O atendimento será avaliado conforme a solicitação, a identidade do requerente, os prazos legais e as hipóteses de conservação permitidas.</p>
          </section>

          <section className={styles.section}>
            <h2>10. Canal de privacidade e atualizações</h2>
            <p>Para dúvidas ou solicitações relacionadas à privacidade, escreva para <a href="mailto:regulatorio@leggare.com">regulatorio@leggare.com</a>. Este canal foi aprovado para contato; a identificação completa da controladora e o fluxo interno de atendimento ainda serão formalizados. Esta política poderá ser atualizada para refletir mudanças nos tratamentos e a conclusão das pendências indicadas.</p>
          </section>
        </div>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="brand footer-brand" href="/" aria-label="Leggare, voltar ao início"><BrandWordmark /></a>
          <div className="footer-meta">
            <p>Consultoria regulatória</p>
            <a href="/privacidade" aria-current="page">Política de Privacidade</a>
            <span>© {new Date().getFullYear()} Leggare</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
