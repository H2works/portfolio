import CorporateHeader from './CorporateHeader';
import CorporateFooter from './CorporateFooter';

interface CorporateLayoutProps {
  children: React.ReactNode;
  activePath?: '/' | '/web' | '/legal';
}

export default function CorporateLayout({
  children,
  activePath = '/',
}: CorporateLayoutProps) {
  return (
    <div className="corporate-site">
      <CorporateHeader activePath={activePath} />
      <main>{children}</main>
      <CorporateFooter />
    </div>
  );
}
