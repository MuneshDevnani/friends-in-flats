This README reflects the current project setup, including the local development process, project structure, and deployment tips:

# Real Estate Listing Application

This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app) and integrated with [Supabase](https://supabase.io/) for backend services including database and storage.

## Getting Started

First, clone the repository and install dependencies:

```bash
git clone https://github.com/MuneshDevnani/friends-in-flats.git
cd friends-in-flats
npm install

Next, run the development server:

npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev

Open http://localhost:3000 with your browser to see the result.

Project Setup
The project uses Next.js in the new app directory structure along with Supabase for:

Managing real estate listings (apartments).
Handling image uploads in rooms associated with apartments.
Storing room and apartment data in Supabase Database.
Uploading images to Supabase Storage.
Key Directories and Files
app/ - Contains all React components and pages using the new Next.js app directory structure.
app/apartmentDetail/[id]/page.js - Dynamic page for viewing apartment details.
app/add-room/page.js - Page for adding new rooms to an apartment.
supabaseClient.js - Initializes the Supabase client.
Configuration
Ensure you set up your .env.local with the necessary Supabase credentials:

NEXT_PUBLIC_SUPABASE_URL=<your-supabase-url>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-supabase-anon-key>


Here is an updated README file for your Next.js project with Supabase integration, including features for managing real estate listings with room and apartment management. This README reflects the current project setup, including the local development process, project structure, and deployment tips:

markdown
Copy code
# Real Estate Listing Application

This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app) and integrated with [Supabase](https://supabase.io/) for backend services including database and storage.

## Getting Started

First, clone the repository and install dependencies:

```bash
git clone <your-repository-url>
cd <your-project-directory>
npm install
Next, run the development server:

bash
Copy code
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
Open http://localhost:3000 with your browser to see the result.

Project Setup
The project uses Next.js in the new app directory structure along with Supabase for:

Managing real estate listings (apartments).
Handling image uploads in rooms associated with apartments.
Storing room and apartment data in Supabase Database.
Uploading images to Supabase Storage.
Key Directories and Files
app/ - Contains all React components and pages using the new Next.js app directory structure.
app/apartmentDetail/[id]/page.js - Dynamic page for viewing apartment details.
app/add-room/page.js - Page for adding new rooms to an apartment.
supabaseClient.js - Initializes the Supabase client.
Configuration
Ensure you set up your .env.local with the necessary Supabase credentials:

plaintext
Copy code
NEXT_PUBLIC_SUPABASE_URL=<your-supabase-url>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-supabase-anon-key>

Features
Add and manage apartment listings.
Add rooms to specific apartments with detailed descriptions.
Upload and manage images for each room using Supabase Storage.

LearnMore
To learn more about Next.js and Supabase, take a look at the following resources:

Next.js Documentation - Learn about Next.js features and API. (https://nextjs.org/docs)
Supabase Documentation - Learn about features and services provided by Supabase.

Deploy on Vercel
The easiest way to deploy your Next.js app is to use the Vercel Platform from the creators of Next.js.