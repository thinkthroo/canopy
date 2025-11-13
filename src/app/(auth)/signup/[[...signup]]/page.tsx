import { DynamicLayoutProps } from '@/types/next';
import { SignUp } from '@clerk/nextjs';
import { metadataModule } from '@/server/metadata';

export const generateMetadata = async (props: DynamicLayoutProps) => {
  return metadataModule.generate({
    description: 'Sign up for an account',
    title: 'Sign Up',
    url: '/signup',
  });
};

const Page = () => {
    return <SignUp path="/signup" />;
}


Page.displayName = 'SignUp';

export default Page;