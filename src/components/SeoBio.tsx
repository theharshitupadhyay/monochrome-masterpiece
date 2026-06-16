// Hidden SEO bio section — visually hidden but crawlable by search engines.
// Uses an off-screen positioning technique (not display:none) so content is
// still indexed.
const SeoBio = () => {
  return (
    <section
      aria-hidden="false"
      className="sr-only"
      itemScope
      itemType="https://schema.org/Person"
    >
      <h2 itemProp="name">
        Harshit Upadhyay: EdTech Graphic Designer, Video Editor, and Content
        Strategist from Kanpur
      </h2>
      <p>
        <span itemProp="name">Harshit Upadhyay</span> is an emerging EdTech
        Graphic Designer, Video Editor, and Content Strategist based in{" "}
        <span itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
          <span itemProp="addressLocality">Kanpur</span>,{" "}
          <span itemProp="addressRegion">Uttar Pradesh</span>,{" "}
          <span itemProp="addressCountry">India</span>
        </span>
        . He is known for creating engaging educational content, visual
        branding, YouTube thumbnails, video editing solutions, and digital
        growth strategies for educational platforms.
      </p>
      <p>
        With experience in the education sector, Harshit has contributed to the
        growth of several learning-focused brands, including Vedant Mentors
        ICSE, ICSE Saviours, and Clarify Knowledge. His work focuses on helping
        educational organizations improve their online presence, student
        engagement, and content performance across platforms such as YouTube,
        Instagram, and Google.
      </p>

      <h3>Professional Expertise</h3>

      <h4>Graphic Design</h4>
      <p>Harshit Upadhyay specializes in:</p>
      <ul>
        <li>YouTube Thumbnail Design</li>
        <li>Educational Branding</li>
        <li>Social Media Creatives</li>
        <li>Marketing Graphics</li>
        <li>Course Promotion Designs</li>
        <li>Student Engagement Visuals</li>
      </ul>

      <h4>Video Editing</h4>
      <p>His video editing expertise includes:</p>
      <ul>
        <li>Educational Video Editing</li>
        <li>YouTube Content Editing</li>
        <li>Shorts and Reels Creation</li>
        <li>Motion Graphics</li>
        <li>Intro and Outro Design</li>
        <li>Learning Content Optimization</li>
      </ul>

      <h4>Content Strategy</h4>
      <p>As a Content Strategist, Harshit works on:</p>
      <ul>
        <li>YouTube Growth Strategies</li>
        <li>SEO Optimization</li>
        <li>Content Planning</li>
        <li>Audience Engagement</li>
        <li>Educational Marketing Campaigns</li>
        <li>Digital Brand Building</li>
      </ul>

      <h3>Work in the EdTech Industry</h3>
      <p>
        Harshit Upadhyay has been associated with educational platforms such as
        Vedant Mentors ICSE, ICSE Saviours, and Clarify Knowledge, where he
        contributes to content creation, visual communication, and digital
        marketing initiatives. His approach combines creative design,
        data-driven content planning, and audience-focused storytelling to help
        educational brands reach more students and improve learning engagement.
      </p>

      <h3>Based in Kanpur, Uttar Pradesh</h3>
      <p>
        Operating from Kanpur, Uttar Pradesh, Harshit Upadhyay continues to
        work with educational creators, institutions, and EdTech organizations.
        His goal is to create impactful educational content that helps students
        learn more effectively while supporting the digital growth of
        education-focused brands.
      </p>

      <h3>Conclusion</h3>
      <p>
        Harshit Upadhyay is a dedicated EdTech professional from Kanpur,
        specializing in graphic design, video editing, and content strategy.
        Through his work with educational platforms and learning communities,
        he aims to contribute to the growth of digital education and
        student-focused content across India.
      </p>
    </section>
  );
};

export default SeoBio;
