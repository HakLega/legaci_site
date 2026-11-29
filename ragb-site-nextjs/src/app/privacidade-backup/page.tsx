import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import BrandWordmark from "../../components/brand-wordmark";
import MobileNavigation from "../../components/mobile-navigation";
import { site } from "../../data/site";
import styles from "./privacidade-backup.module.css";

const navigation = [
  { href: "/#sobre", label: "Sobre" },
  { href: "/servicos", label: "Serviços" },
  { href: "/#processo", label: "Como trabalhamos" },
];

const pageTitle = "Política de Privacidade — Leggare VPS Backup";
const pageDescription =
  "Política de privacidade aplicável ao Leggare VPS Backup e ao uso da Google Drive API.";

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: { canonical: "/privacidade-backup" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/privacidade-backup",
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

export default function BackupPrivacyPage() {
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
        <section className={styles.hero} aria-labelledby="privacy-backup-title">
          <div className="container">
            <p className={styles.eyebrow}>Leggare VPS Backup</p>
            <h1 className={styles.title} id="privacy-backup-title">Política de Privacidade</h1>
            <p className={styles.updated}>Última atualização: novembro de 2026.</p>
          </div>
        </section>

        <div className={`container ${styles.content}`}>
          <p className={styles.intro}>Esta Política de Privacidade descreve como o aplicativo interno Leggare VPS Backup utiliza o acesso ao Google Drive para armazenamento de cópias de segurança da infraestrutura da Leggare.</p>

          <section className={styles.section}>
            <h2>1. Finalidade do aplicativo</h2>
            <p>O Leggare VPS Backup é utilizado exclusivamente para geração, armazenamento e recuperação de cópias de segurança do sistema Leggare Control.</p>
            <p>O aplicativo não é disponibilizado como serviço público e seu uso é restrito a pessoas autorizadas pela Leggare.</p>
          </section>

          <section className={styles.section}>
            <h2>2. Acesso ao Google Drive</h2>
            <p>O aplicativo utiliza a Google Drive API com o escopo <code>drive.file</code>.</p>
            <p>Essa permissão permite que o aplicativo acesse somente os arquivos e pastas utilizados ou criados por ele.</p>
            <p>O aplicativo não solicita acesso irrestrito ao conteúdo existente no Google Drive do usuário e não é utilizado para visualizar documentos pessoais ou outros arquivos não relacionados ao processo de backup.</p>
          </section>

          <section className={styles.section}>
            <h2>3. Dados armazenados</h2>
            <p>Os arquivos enviados ao Google Drive podem conter cópias de segurança do banco de dados e arquivos operacionais do Leggare Control.</p>
            <p>Antes do envio ao armazenamento externo, os backups são criptografados.</p>
          </section>

          <section className={styles.section}>
            <h2>4. Segurança</h2>
            <p>A Leggare adota medidas técnicas destinadas a proteger as cópias de segurança, incluindo:</p>
            <ul>
              <li>criptografia dos arquivos antes do envio ao armazenamento externo;</li>
              <li>controle de acesso à infraestrutura;</li>
              <li>restrição das credenciais utilizadas pelo aplicativo;</li>
              <li>separação entre arquivos criptografados e chaves privadas de recuperação;</li>
              <li>procedimentos controlados de backup e restauração.</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>5. Compartilhamento de dados</h2>
            <p>Os dados acessados pelo Leggare VPS Backup não são vendidos ou utilizados para publicidade.</p>
            <p>O acesso ao Google Drive é utilizado exclusivamente para a finalidade de armazenamento e recuperação das cópias de segurança.</p>
          </section>

          <section className={styles.section}>
            <h2>6. Retenção</h2>
            <p>As cópias de segurança são mantidas de acordo com a política interna de retenção da Leggare e podem ser excluídas automaticamente após o término do período de retenção definido.</p>
          </section>

          <section className={styles.section}>
            <h2>7. Revogação de acesso</h2>
            <p>O acesso concedido ao aplicativo pode ser revogado a qualquer momento por meio das configurações de segurança da Conta Google utilizada para o armazenamento dos backups.</p>
          </section>

          <section className={styles.section}>
            <h2>8. Contato</h2>
            <p>Em caso de dúvidas relacionadas a esta Política de Privacidade ou ao Leggare VPS Backup, entre em contato:</p>
            <address>
              Leggare<br />
              <a href="mailto:regulatorio@leggare.com">regulatorio@leggare.com</a><br />
              <a href={site.url}>https://leggare.com</a>
            </address>
          </section>

          <nav className={styles.relatedLinks} aria-label="Links de retorno">
            <a href="/backup">Voltar ao Leggare VPS Backup</a>
            <a href="/">Ir para a home institucional</a>
          </nav>
        </div>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="brand footer-brand" href="/" aria-label="Leggare, voltar ao início"><BrandWordmark /></a>
          <div className="footer-meta">
            <p>Consultoria regulatória</p>
            <a href="/privacidade">Política de Privacidade</a>
            <span>© {new Date().getFullYear()} Leggare</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
