import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Home() {
  return (
    // <div>
    //   <div>Canopy Codebase Architecture</div>
    //   <div>we will build an application applying patterns, inspired by the open source projects.</div>

    //   <div>Application features</div>
    //   <div>1. Authentication</div>
    //   <div>2. Create discussions</div>
    //   <div>3. Edit discussions</div>
    //   <div>4. Delete discussions</div>
    //   <div>5. Comment on discussions</div>
    //   <div>6. Delete all comments</div>

    //   <div>In this codebase, we demonstrate best practices used in the following open source projects:</div>
    //   <div>1. LobeChat</div>

    //   <div>
    //     <button>Get started</button>
    //     <button>Github repo</button>
    //   </div>

    //   <div>
    //     Heavily inspired by <a href="https://github.com/alan2207/bulletproof-react">Bulletproof React</a>
    //   </div>
    //   <div>we will implement the following architectural concepts:</div>

    //   <div>Components structure</div>
    //   <div>State management</div>


    //   <div>Additional enhancements</div>
    //   1. i18n
    //   2. Testing using vitest
    // </div>
    <main className="min-h-screen text-gray-900 py-20">
      {/* Simple Header Section */}
      <div className="flex items-center justify-between py-8 px-6 max-w-3xl mx-auto">
        <div>
          <h1 className="text-2xl font-bold mb-2">Canopy</h1>
          <p className="text-gray-600">
            Canopy demonstrates best practices, inspired by LobeChat codebase architecture.
          </p> 
        </div>
        <div>
          {/* <button className="bg-white border border-gray-300 text-gray-900 px-6 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors">
            View Demo
          </button> */}
          <Button variant="default">
            View Demo
          </Button>
        </div>
      </div>

      {/* TODO: Update Screenshot Section */}
      <div className="max-w-3xl mx-auto px-6">
        <div className="rounded-xl overflow-hidden">
          <img 
            src="/canopy.png" 
            alt="SaaS Starter" 
            className="w-full h-auto"
          />
        </div>
      </div>

      {/* Documentation Section with Sidebar */}
      <div className="max-w-3xl px-8 mx-auto py-12">
        <div className="flex flex-col lg:flex-row gap-38">
          {/* Main Content */}
          <div className="flex-1 prose prose-gray max-w-none">
            <p className="text-gray-700 mb-8">
              <strong>Demo:</strong>{" "}
              <a href="https://canopy.thinkthroo.com/" className="text-blue-600 hover:underline">
                https://canopy.thinkthroo.com/
              </a>
            </p>

            {/* Features */}
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Features</h3>
          <ul className="list-disc list-inside space-y-2 mb-8 text-gray-700">
            <li>Marketing landing page (/) with animated Terminal element</li>
            <li>Pricing page (/pricing) which connects to Stripe Checkout</li>
            <li>Dashboard pages with CRUD operations on users/teams</li>
            <li>Basic RBAC with Owner and Member roles</li>
            <li>Subscription management with Stripe Customer Portal</li>
            <li>Email/password authentication with JWTs stored to cookies</li>
            <li>Global middleware to protect logged-in routes</li>
            <li>Local middleware to protect Server Actions or validate Zod schemas</li>
            <li>Activity logging system for any user events</li>
          </ul>

          {/* Tech Stack */}
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Tech Stack</h3>
          <ul className="list-disc list-inside space-y-2 mb-8 text-gray-700">
            <li><strong>Framework:</strong> Next.js</li>
            <li><strong>Database:</strong> Postgres</li>
            <li><strong>ORM:</strong> Drizzle</li>
            <li><strong>Payments:</strong> Stripe</li>
            <li><strong>UI Library:</strong> shadcn/ui</li>
          </ul>

          {/* Getting Started */}
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Getting Started</h3>
          <div className="bg-gray-900 text-gray-100 p-4 rounded-lg mb-6 font-mono text-sm">
            <div className="text-green-400">git clone https://github.com/nextjs/saas-starter</div>
            <div className="text-green-400">cd saas-starter</div>
            <div className="text-green-400">pnpm install</div>
          </div>

          {/* Running Locally */}
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Running Locally</h3>
          <p className="text-gray-700 mb-4">Install and log in to your Stripe account:</p>
          <div className="bg-gray-900 text-gray-100 p-4 rounded-lg mb-6 font-mono text-sm">
            <div className="text-green-400">stripe login</div>
          </div>

          <p className="text-gray-700 mb-4">Use the included setup script to create your .env file:</p>
          <div className="bg-gray-900 text-gray-100 p-4 rounded-lg mb-6 font-mono text-sm">
            <div className="text-green-400">pnpm db:setup</div>
          </div>

          <p className="text-gray-700 mb-4">Run the database migrations and seed the database with a default user and team:</p>
          <div className="bg-gray-900 text-gray-100 p-4 rounded-lg mb-6 font-mono text-sm">
            <div className="text-green-400">pnpm db:migrate</div>
            <div className="text-green-400">pnpm db:seed</div>
          </div>

          <p className="text-gray-700 mb-4">This will create the following user and team:</p>
          <ul className="list-disc list-inside space-y-2 mb-6 text-gray-700">
            <li><strong>User:</strong> test@test.com</li>
            <li><strong>Password:</strong> admin123</li>
          </ul>

          <p className="text-gray-700 mb-4">You can also create new users through the /sign-up route.</p>

          <p className="text-gray-700 mb-4">Finally, run the Next.js development server:</p>
          <div className="bg-gray-900 text-gray-100 p-4 rounded-lg mb-6 font-mono text-sm">
            <div className="text-green-400">pnpm dev</div>
          </div>

          <p className="text-gray-700 mb-6">
            Open <span className="font-mono bg-gray-100 px-2 py-1 rounded">http://localhost:3000</span> in your browser to see the app in action.
          </p>

          <p className="text-gray-700 mb-4">You can listen for Stripe webhooks locally through their CLI to handle subscription change events:</p>
          <div className="bg-gray-900 text-gray-100 p-4 rounded-lg mb-8 font-mono text-sm">
            <div className="text-green-400">stripe listen --forward-to localhost:3000/api/stripe/webhook</div>
          </div>

          {/* Testing Payments */}
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Testing Payments</h3>
          <p className="text-gray-700 mb-4">To test Stripe payments, use the following test card details:</p>
          <ul className="list-disc list-inside space-y-2 mb-8 text-gray-700">
            <li><strong>Card Number:</strong> 4242 4242 4242 4242</li>
            <li><strong>Expiration:</strong> Any future date</li>
            <li><strong>CVC:</strong> Any 3-digit number</li>
          </ul>

          {/* Going to Production */}
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Going to Production</h3>
          <p className="text-gray-700 mb-6">When you're ready to deploy your SaaS application to production, follow these steps:</p>

          <h4 className="text-xl font-semibold text-gray-900 mb-3">Set up a production Stripe webhook</h4>
         <div className="space-y-2 mb-6 text-gray-700">
  <p>
    Go to the Stripe Dashboard and create a new webhook for your production environment.
  </p>
  <p>
    Set the endpoint URL to your production API route (e.g.,{" "}
    <span className="font-mono bg-gray-100 px-2 py-1 rounded">
      https://yourdomain.com/api/stripe/webhook
    </span>
    ).
  </p>
  <p>
    Select the events you want to listen for (e.g.,{" "}
    <span className="font-mono bg-gray-100 px-2 py-1 rounded">
      checkout.session.completed
    </span>
    ,{" "}
    <span className="font-mono bg-gray-100 px-2 py-1 rounded">
      customer.subscription.updated
    </span>
    ).
  </p>
</div>


          <h4 className="text-xl font-semibold text-gray-900 mb-3">Deploy to Vercel</h4>
         <div className="space-y-2 mb-6 text-gray-700">
  <p>Push your code to a GitHub repository.</p>
  <p>Connect your repository to Vercel and deploy it.</p>
  <p>Follow the Vercel deployment process, which will guide you through setting up your project.</p>
</div>


          <h4 className="text-xl font-semibold text-gray-900 mb-3">Add environment variables</h4>
          <p className="text-gray-700 mb-4">
            In your Vercel project settings (or during deployment), add all the necessary environment variables. 
            Make sure to update the values for the production environment, including:
          </p>
          <ul className="list-disc list-inside space-y-2 mb-8 text-gray-700">
            <li><strong>BASE_URL:</strong> Set this to your production domain.</li>
            <li><strong>STRIPE_SECRET_KEY:</strong> Use your Stripe secret key for the production environment.</li>
            <li><strong>STRIPE_WEBHOOK_SECRET:</strong> Use the webhook secret from the production webhook you created in step 1.</li>
            <li><strong>POSTGRES_URL:</strong> Set this to your production database URL.</li>
            <li><strong>AUTH_SECRET:</strong> Set this to a random string. <span className="font-mono bg-gray-100 px-2 py-1 rounded">openssl rand -base64 32</span> will generate one.</li>
          </ul>
          </div>

          {/* Sidebar */}
          <div className="lg:w-72 flex-shrink-0 space-y-6">
            {/* GitHub Repo */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-3">GitHub Repo</h4>
              <a href="https://github.com/nextjs/saas-starter" className="text-blue-600 hover:underline text-sm">
                nextjs/saas-starter
              </a>
            </div>

            {/* Use Cases */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Use Cases</h4>
              <div className="flex flex-col gap-2">
                <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-md text-sm inline-block w-fit">
                  Authentication
                </span>
                <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-md text-sm inline-block w-fit">
                  Admin Dashboard
                </span>
                <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-md text-sm inline-block w-fit">
                  SaaS
                </span>
              </div>
            </div>

            {/* Stack */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Stack</h4>
              <div className="flex flex-col gap-2">
                <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-md text-sm inline-block w-fit">
                  Next.js
                </span>
                <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-md text-sm inline-block w-fit">
                  Tailwind
                </span>
              </div>
            </div>

            {/* Database */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Database</h4>
              <div className="flex flex-col gap-2">
                <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-md text-sm inline-block w-fit">
                  Postgres
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
