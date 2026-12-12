# Sanity Studio Setup

This project includes an embedded Sanity Studio for managing blog content and project screenshots.

## Upload your profile photo

For your personal photo, open **Profile** in Studio, upload a **Profile photo**, adjust its crop and focal point, and click **Publish**. The photo appears on the About page. Leave the optional description empty to use your name as its accessible description. Your existing avatar stays visible until you publish a photo; removing or unpublishing the photo restores it. Photo changes use the same 60-second refresh interval as project screenshots.

## Upload project screenshots

1. Open `http://localhost:3000/studio` while the site is running locally and sign in to your existing Sanity account.
2. Choose **Projects**, then one of the six project names.
3. Upload the main **Screenshot** and add its **Image description**.
4. Optionally add a **Dark mode screenshot**; otherwise the main image is used in both themes.
5. Click **Publish**. The screenshot appears in the project collection and the individual project page.

Use the `localhost` address for local Studio access so it matches the project's allowed origin. The deployed site uses `/studio`; the legacy `/admin` address redirects there.

Project image data refreshes on a 60-second interval. Refresh the project page again after a minute if the old image is still visible. For immediate refreshes, include `projectMedia` in the webhook filter documented in `WEBHOOK_SETUP.md`.

Local images remain as fallbacks until screenshots are published. Nillar keeps its company graphic as the fallback. Unpublishing screenshot settings restores those fallbacks. No screenshots are added to the minimal homepage.

## Setup Instructions

1. **Create a Sanity account** at [sanity.io](https://sanity.io)

2. **Install Sanity CLI** globally:
   ```bash
   npm install -g @sanity/cli
   ```

3. **Login to Sanity**:
   ```bash
   sanity login
   ```

4. **Create a new Sanity project**:
   ```bash
   sanity init --project-name "abdulrahman-portfolio"
   ```

5. **Update environment variables**:
   - Copy `.env.example` to `.env.local`
   - Replace `your-project-id` with your actual Sanity project ID
   - Update other variables as needed

6. **Access the Studio**:
   - Navigate to `/studio` in your browser
   - Start creating blog posts and author profiles

## Features

- **Blog Management**: Create and manage blog posts with rich text content
- **Author Profiles**: Manage author information and bios
- **Categories**: Organize posts by categories (SaaS, Startup, Technical, etc.)
- **SEO Optimization**: Meta descriptions, slugs, and featured images
- **Embedded Studio**: Manage content directly from your portfolio site

## Content Types

- **Blog Posts**: Title, slug, content, featured image, categories, publish date
- **Authors**: Name, bio, profile image
- **Rich Content**: Support for images, links, headings, and formatted text
