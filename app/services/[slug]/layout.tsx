import { Container } from "@/components/ui/primitives";
import { LanguageLinks } from "@/components/languages/LanguageLinks";
import { isTranslatedSlug, languageMenu } from "@/lib/localization";

export default async function ServiceLanguages({ children, params }: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const {slug} = await params;
  if (!isTranslatedSlug(slug)) return children;
  return (
    <>
      <Container width="page">
        <LanguageLinks links={languageMenu(slug)} current="en-GB" label="Language" />
      </Container>
      {children}
    </>
  );
}
