import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import BrandWordmark from "../../components/brand-wordmark";
import MobileNavigation from "../../components/mobile-navigation";
import { site } from "../../data/site";
import styles from "./backup.module.css";

const navigation = [
  { href: "/#sobre", label: "Sobre" },
  { href: "/servicos", label: "Serviços" },
  { href: "/#processo", label: "Como trabalhamos" },
];

const pageTitle = "Leggare VPS Backup | Leggare";
const pageDescription =
  "Informações sobre o sistema interno de backup criptografado utilizado pela Leggare.";

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: { canonical: "/backup" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/backup",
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

export default function BackupPage() {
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
        <section className={styles.hero} aria-labelledby="backup-title">
          <div className="container">
            <p className={styles.eyebrow}>Ferramenta interna</p>
            <h1 className={styles.title} id="backup-title">Leggare VPS Backup</h1>
            <p className={styles.intro}>
              O Leggare VPS Backup é uma ferramenta interna utilizada pela Leggare para realizar cópias de segurança da infraestrutura do sistema Leggare Control.
            </p>
          </div>
        </section>

        <div className={`container ${styles.content}`}>
          <section className={styles.section}>
            <h2>Finalidade</h2>
            <p>O aplicativo tem como finalidade:</p>
            <ul>
              <li>gerar cópias de segurança do banco de dados e dos arquivos operacionais do Leggare Control;</li>
              <li>criptografar os arquivos antes do envio ao armazenamento externo;</li>
              <li>armazenar cópias de segurança fora do servidor principal;</li>
              <li>permitir procedimentos controlados de recuperação em caso de necessidade.</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>Acesso ao Google Drive</h2>
            <p>O aplicativo utiliza acesso limitado ao Google Drive por meio do escopo <code>drive.file</code>.</p>
            <p>Esse nível de permissão permite que o aplicativo crie, consulte, atualize e exclua somente os arquivos utilizados ou criados pelo próprio aplicativo.</p>
            <p>O Leggare VPS Backup não é utilizado para navegar, consultar ou acessar outros arquivos existentes no Google Drive do usuário.</p>
          </section>

          <section className={styles.section}>
            <h2>Segurança</h2>
            <p>As cópias de segurança são criptografadas antes de serem enviadas ao armazenamento externo.</p>
            <p>As chaves privadas utilizadas para recuperação dos backups não são armazenadas junto aos arquivos de backup no servidor.</p>
            <p>O acesso ao aplicativo e à infraestrutura é restrito aos administradores autorizados pela Leggare.</p>
          </section>

          <section className={styles.section}>
            <h2>Contato</h2>
            <p>Para informações relacionadas ao Leggare VPS Backup ou ao tratamento de dados associado à ferramenta, entre em contato com a Leggare:</p>
            <a className={styles.email} href="mailto:regulatorio@leggare.com">regulatorio@leggare.com</a>
          </section>

          <nav className={styles.relatedLinks} aria-label="Informações relacionadas">
            <a href="/privacidade-backup">Política de Privacidade — Leggare VPS Backup</a>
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
