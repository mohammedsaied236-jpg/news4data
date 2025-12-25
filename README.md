# news4data

A news website built with HTML, CSS, and JavaScript.

## How to Use the Site

1. **Run the Server:**
   - Open a terminal in the project folder.
   - Run `node server.js` to start the local server.
   - Open your browser and go to `http://localhost:3000` to view the site.

2. **Navigate the Site:**
   - **Home:** Main page with featured news and secondary stories.
   - **News:** Dedicated page with 5 news articles (opens in new tab).
   - **Contact:** Contact form to send messages.
   - **Privacy Policy:** Information about data protection.

3. **Social Media:** Links in the header (currently placeholders).

## Adding Blog Posts / Articles

Since this is a static site, articles are added manually by editing the HTML files.

### To Add Articles to the Home Page:
1. Open `index.html`.
2. Find the `<section class='secondary-stories'>`.
3. Add a new `<article class='story'>` block inside it, like:
   ```html
   <article class='story'>
       <img src='https://picsum.photos/300/200?random=NEWNUMBER' alt='Article Image'>
       <h3>Your Article Title</h3>
       <p>Brief description of the article.</p>
       <a href='#' class='read-more'>Read More</a>
   </article>
   ```

### To Add Articles to the News Page:
1. Open `news.html`.
2. Find the `<section class='news-section'>`.
3. Add a new `<article class='news-article'>` block, like:
   ```html
   <article class='news-article'>
       <img src='https://picsum.photos/400/250?random=NEWNUMBER' alt='Article Image'>
       <h3>Article Title</h3>
       <p>Detailed description with keywords.</p>
       <a href='https://example.com' target='_blank' class='read-more'>Read More</a>
   </article>
   ```

### Tips for Adding Content:
- Use unique random numbers for images to get different pictures.
- Include relevant keywords in descriptions for SEO.
- Update meta descriptions and keywords in `<head>` if needed.
- For real images, replace the src with your image URLs.

## Deployment to Firebase Hosting (Google)

To deploy your site using Google's Firebase Hosting:

1. **Install Firebase CLI:**
   - Download and install Node.js if not already installed.
   - Open terminal and run: `npm install -g firebase-tools`

2. **Login to Firebase:**
   - Run: `firebase login`
   - Follow the prompts to log in with your Google account.

3. **Initialize Firebase in your project:**
   - In the project folder, run: `firebase init`
   - Select "Hosting" from the options.
   - Choose "Use an existing project" or create a new one.
   - Set public directory to the current folder (press Enter).
   - Configure as single-page app: No.
   - Do not overwrite index.html.

4. **Deploy the Site:**
   - Run: `firebase deploy`
   - Your site will be live at the URL provided (e.g., `https://yourproject.firebaseapp.com`)

5. **Custom Domain (Optional):**
   - In Firebase Console, go to Hosting > Add custom domain.
   - Follow instructions to connect your domain.

This will make your site accessible worldwide via Google.

## Alternative: GitHub Pages

To deploy to GitHub Pages (free):

1. Create a GitHub account and repository.
2. Upload all files to the repository.
3. Go to Settings > Pages, select main branch, save.
4. Site available at `https://username.github.io/repo/`

## SEO and Google Search

After deployment:
- Submit your site to Google Search Console.
- Ensure meta tags are present for better indexing.