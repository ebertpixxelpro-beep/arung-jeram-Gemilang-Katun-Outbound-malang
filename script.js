document.addEventListener("DOMContentLoaded", function() {
  // Back to top button
  const topBtn = document.getElementById("backToTop");
  if(topBtn) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 300) {
        topBtn.classList.add("show");
      } else {
        topBtn.classList.remove("show");
      }
    });
    topBtn.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Auto TOC Generation
  const articleContent = document.querySelector('.article-content');
  if (articleContent) {
    const headings = articleContent.querySelectorAll('h2, h3');
    const tocBody = document.getElementById('tocBody');
    const tocHeader = document.getElementById('tocHeader');
    
    if (headings.length > 0 && tocBody) {
      let tocHTML = '<ul>';
      let currentLevel = 2;
      
      headings.forEach((heading, index) => {
        // Generate ID if missing
        if (!heading.id) {
          heading.id = 'heading-' + index;
        }
        
        const level = parseInt(heading.tagName.substring(1));
        const text = heading.textContent;
        const href = '#' + heading.id;
        
        if (level === 2) {
          if (currentLevel === 3) tocHTML += '</ul></li>';
          tocHTML += `<li><a href="${href}">${text}</a>`;
          currentLevel = 2;
        } else if (level === 3) {
          if (currentLevel === 2) {
            tocHTML += '<ul>';
            currentLevel = 3;
          }
          tocHTML += `<li><a href="${href}">${text}</a></li>`;
        }
      });
      
      if (currentLevel === 3) tocHTML += '</ul></li>';
      if (currentLevel === 2) tocHTML += '</li>';
      tocHTML += '</ul>';
      
      tocBody.innerHTML = tocHTML;
      
      // Smooth scroll for TOC links
      tocBody.querySelectorAll('a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
          e.preventDefault();
          const targetId = this.getAttribute('href');
          const targetElement = document.querySelector(targetId);
          if (targetElement) {
            const yOffset = -80; // offset for fixed navbar
            const y = targetElement.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({top: y, behavior: 'smooth'});
          }
        });
      });
    }

    // Toggle TOC
    if (tocHeader) {
      tocHeader.addEventListener('click', function() {
        this.classList.toggle('collapsed');
        if (tocBody.style.display === 'none' || !tocBody.style.display) {
          tocBody.style.display = 'block';
        } else {
          tocBody.style.display = 'none';
        }
      });
    }
  }

  // Share buttons
  const shareWa = document.querySelector('.share-wa');
  const shareFb = document.querySelector('.share-fb');
  const shareTw = document.querySelector('.share-tw');
  const shareLink = document.querySelector('.share-link');
  
  const currentUrl = encodeURIComponent(window.location.href);
  const currentTitle = encodeURIComponent(document.title);
  
  if(shareWa) shareWa.href = `https://api.whatsapp.com/send?text=${currentTitle}%20${currentUrl}`;
  if(shareFb) shareFb.href = `https://www.facebook.com/sharer/sharer.php?u=${currentUrl}`;
  if(shareTw) shareTw.href = `https://twitter.com/intent/tweet?url=${currentUrl}&text=${currentTitle}`;
  if(shareLink) {
    shareLink.addEventListener('click', function(e) {
      e.preventDefault();
      navigator.clipboard.writeText(window.location.href).then(() => {
        alert('Tautan disalin ke papan klip!');
      });
    });
  }
});
