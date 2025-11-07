window.addEventListener('scroll', function() {
  const header = document.querySelector('.header');
  const nav = document.querySelector('.nav');

  if (window.scrollY > header.offsetHeight) {
    
    nav.style.position = 'fixed';
    nav.style.top = '0';
    nav.classList.add('scrolled');  
  } else {
   
    nav.style.position = 'sticky';
    nav.style.top = '0';
    nav.classList.remove('scrolled'); 
  }
});


// Popup with Countdown
document.addEventListener("DOMContentLoaded", function() {
  const popup = document.getElementById("popup");
  const countdownEl = document.getElementById("countdown");
  const closeBtn = document.getElementById("closePopup");

 
  popup.style.display = "flex";

 
  const endTime = new Date().getTime() + (10 * 60 * 1000);

  const timer = setInterval(() => {
    const now = new Date().getTime();
    const distance = endTime - now;

    if (distance <= 0) {
      clearInterval(timer);
      countdownEl.innerHTML = "Expired!";
    } else {
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);
      countdownEl.innerHTML = `${minutes}m ${seconds}s`;
    }
  }, 1000);


  closeBtn.addEventListener("click", () => {
    popup.style.display = "none";
  });
});

// search part
document.addEventListener('DOMContentLoaded', () => {
    const searchableItems = [
        { title: 'ABOUT', url: '#' },
        { title: 'VOLUNTEERS', url: '#' },
        { title: 'SPONSORS', url: '#' },
        { title: 'Program', url: '#' },
        { title: 'Schedule', url: '#' },
        { title: 'Planning', url: '#' },
        { title: 'Buy Tickets', url: './tickets.html' },
        { title: 'Contact Us', url: './login.html' }
    ];

    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');

    if (searchInput && searchResults) {
        searchInput.addEventListener('keyup', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            searchResults.innerHTML = '';
            searchResults.style.display = 'none';

            if (searchTerm.length > 1) {
                const filteredItems = searchableItems.filter(item => {
                    return item.title.toLowerCase().includes(searchTerm);
                });
                displayResults(filteredItems);
            }
        });

        // برای مخفی کردن نتایج هنگام کلیک در بیرون از باکس جستجو
        document.addEventListener('click', (e) => {
            if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
                searchResults.style.display = 'none';
            }
        });
    }

    function displayResults(results) {
        if (results.length > 0) {
            const ul = document.createElement('ul');
            results.forEach(item => {
                const li = document.createElement('li');
                const a = document.createElement('a');
                a.href = item.url;
                a.textContent = item.title;
                li.appendChild(a);
                ul.appendChild(li);
            });
            searchResults.appendChild(ul);
            searchResults.style.display = 'block';
        } else {
            const ul = document.createElement('ul');
            const li = document.createElement('li');
            li.textContent = 'No result found.';
            ul.appendChild(li);
            searchResults.appendChild(ul);
            searchResults.style.display = 'block';
        }
    }
});
