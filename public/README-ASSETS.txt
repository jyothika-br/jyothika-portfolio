PORTFOLIO ASSET GUIDE (For Jyothika BR)
=======================================

To replace placeholders with your real files:

1. Profile Photo
   - Place your photo at: public/profile.jpg (or .png / .webp)
   - In src/data/portfolioData.js, set:
     profileImage: '/profile.jpg'

2. Resume PDF
   - Place your resume PDF at: public/resume.pdf
   - In src/data/portfolioData.js, set:
     resumeUrl: '/resume.pdf'

3. LinkedIn URL
   - In src/data/portfolioData.js, set:
     linkedin: 'https://www.linkedin.com/in/your-profile-id'

4. Project Images
   - Fertilizer project screenshot: public/projects/fertilizer-app.png
     Update `image` in `projects[0]` inside src/data/portfolioData.js.
   - AWS Cloud Security architecture diagram: public/projects/aws-security-arch.png
     Update `image` in `projects[1]` inside src/data/portfolioData.js.

5. Certificate Images
   - Cloud Computing Internship certificate: public/certificates/cloud-internship.png
   - Cloud Masters Program certificate: public/certificates/cloud-masters.png
   - Update `image` in `certifications` inside src/data/portfolioData.js.

6. Working Contact Form (Optional)
   - Sign up for a free form endpoint (for example, Formspree at https://formspree.io).
   - In src/data/portfolioData.js, set:
     contactFormEndpoint: 'https://formspree.io/f/your-form-id'
   - Until this is set, the contact form validates inputs and lets visitors open
     their email app or copy the formatted message — it will never fake a submission.
