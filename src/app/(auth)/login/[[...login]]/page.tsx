import { SignIn } from '@clerk/nextjs';
import { notFound } from 'next/navigation';

import { enableClerk } from '@/const/auth';
import { BRANDING_NAME } from '@/const/branding';
import { metadataModule } from '@/server/metadata';
import { DynamicLayoutProps } from '@/types/next';

export const generateMetadata = async (props: DynamicLayoutProps) => {
  return metadataModule.generate({
    description: 'Sign in to your account',
    title: 'Sign In - ' + BRANDING_NAME,
    url: '/login',
  });
};

const Page = () => {
  if (!enableClerk) return notFound();

  return <SignIn path="/login" />;
};

Page.displayName = 'Login';

export default Page;