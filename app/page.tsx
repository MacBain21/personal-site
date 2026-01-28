import { EditorialHero } from '@/components/home/EditorialHero';
import { ProofStrip } from '@/components/home/ProofStrip';
import { SelectedWork } from '@/components/home/SelectedWork';
import { PersonalDimension } from '@/components/home/PersonalDimension';
import { ExperiencePreview } from '@/components/home/ExperiencePreview';

export default function Home() {
  return (
    <>
      <EditorialHero />
      <ProofStrip />
      <SelectedWork />
      <PersonalDimension />
      <ExperiencePreview />
    </>
  );
}
