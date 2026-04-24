document.addEventListener('DOMContentLoaded',()=>{
  // --- Navigation Logic ---
  const navItems = document.querySelectorAll('.nav-item');
  const views = document.querySelectorAll('.view');
  const pageTitle = document.querySelector('.page-title');

  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const span = item.querySelector('span');
      if (!span) return;
      
      const target = span.textContent.toLowerCase().trim();
      
      // Update active nav
      navItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');

      // Update active view
      views.forEach(v => v.classList.remove('active'));
      const activeView = document.getElementById(`${target}-view`);
      
      if (activeView) {
        activeView.classList.add('active');
        // Update title
        pageTitle.textContent = `${span.textContent} Dashboard`;
        if (target === 'dashboard') pageTitle.textContent = 'Reviews Dashboard';
      }
    });
  });

  // --- Data & Charts ---
  const labels = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct'];
  const reviewsData = [120, 180, 240, 210, 300, 380, 420, 480, 560, 680];

  // Line chart
  const reviewsCanvas = document.getElementById('reviewsChart');
  if (reviewsCanvas) {
    const reviewsCtx = reviewsCanvas.getContext('2d');
    new Chart(reviewsCtx,{
      type:'line',
      data:{labels, datasets:[{label:'Reviews',data:reviewsData,borderColor:'#2563eb',backgroundColor:'rgba(37,99,235,0.10)',fill:true,tension:0.35,pointRadius:4,pointBackgroundColor:'#fff',pointBorderWidth:2}]},
      options:{
        plugins:{legend:{display:false},tooltip:{mode:'index',intersect:false}},
        maintainAspectRatio:false,
        layout: { padding: { right: 20, left: 10, top: 10, bottom: 10 } },
        scales:{
          x:{grid:{display:false},ticks:{color:'#475569', font:{weight:'600'}}},
          y:{grid:{color:'#eef2f7'},ticks:{color:'#475569', font:{weight:'600'}, padding: 10}}
        }
      }
    });
  }

  // Doughnut chart
  const platformCanvas = document.getElementById('platformChart');
  if (platformCanvas) {
    const platformCtx = platformCanvas.getContext('2d');
    const platformData = [5400, 3600, 3384];
    const platformColors = ['#2563eb','#10b981','#f59e0b'];
    new Chart(platformCtx,{type:'doughnut',data:{labels:['Amazon','Google','Facebook'],datasets:[{data:platformData,backgroundColor:platformColors,hoverOffset:8}]},options:{plugins:{legend:{display:false}},maintainAspectRatio:false}});
    
    // Legend
    const legend = document.getElementById('platformLegend');
    if (legend) {
      legend.innerHTML = '';
      ['Amazon','Google','Facebook'].forEach((name,i)=>{
        const div=document.createElement('div');div.className='item';div.innerHTML=`<div class=swatch style="background:${platformColors[i]}"></div><div style="font-size:13px;color:#0f172a">${name} — <strong>${platformData[i].toLocaleString()}</strong></div>`;legend.appendChild(div);
      });
    }
  }

  // --- Reviews Table ---
  const sampleReviews = [
    {name:'Priya S', platform:'Amazon', rating:5, text:'Fast delivery and great packaging!', date:'2026-05-16', status:'Replied'},
    {name:'Rahul M', platform:'Google', rating:3, text:'Product ok but delivery delayed.', date:'2026-05-15', status:'Pending'},
    {name:'Sana K', platform:'Facebook', rating:4, text:'Good quality, will buy again.', date:'2026-05-13', status:'Replied'},
    {name:'Amit P', platform:'Amazon', rating:2, text:'Missing accessories in the box.', date:'2026-05-10', status:'Flagged'},
    {name:'Neha T', platform:'Google', rating:1, text:'Received wrong color.', date:'2026-05-08', status:'Pending'},
    {name:'Karan V', platform:'Facebook', rating:5, text:'Absolutely love the design!', date:'2026-05-07', status:'Replied'},
    {name:'Simran J', platform:'Amazon', rating:4, text:'Good value for money.', date:'2026-05-05', status:'Pending'},
  ];

  function populateTable(id, reviews, isFull = false) {
    const tbody = document.getElementById(id);
    if (!tbody) return;
    tbody.innerHTML = '';
    reviews.forEach(r=>{
      const tr = document.createElement('tr');
      const stars = '★'.repeat(r.rating) + '☆'.repeat(5-r.rating);
      
      if(isFull) {
        const statusClass = r.status === 'Replied' ? 'success' : (r.status === 'Flagged' ? 'danger' : 'muted');
        tr.innerHTML = `
          <td style="font-weight:700;color:#0f172a">${r.name}</td>
          <td>${r.platform}</td>
          <td><span class="delta ${statusClass}" style="background:transparent; padding:0;">${r.status}</span></td>
          <td style="color:#f59e0b">${stars}</td>
          <td style="max-width:300px; font-size:13px;">${r.text}</td>
          <td><button class="chip" style="font-size:11px;">View Details</button></td>
        `;
      } else {
        tr.innerHTML = `<td style="font-weight:700;color:#0f172a">${r.name}</td><td>${r.platform}</td><td style="color:#f59e0b">${stars}</td><td>${r.text}</td><td>${r.date}</td>`;
      }
      tbody.appendChild(tr);
    });
  }

  populateTable('reviewsBody', sampleReviews.slice(0, 5));
  populateTable('allReviewsBody', sampleReviews, true);

  // Filters: mock interactions
  const platformFilter = document.getElementById('platformFilter');
  if(platformFilter) {
    platformFilter.addEventListener('change', e=>{
      const v = e.target.value;
      const total = document.getElementById('totalReviews');
      if(total) {
        if(v==='amazon') total.textContent='5,400';
        else if(v==='google') total.textContent='3,600';
        else if(v==='facebook') total.textContent='3,384';
        else total.textContent='12,384';
      }
    });
  }

  // Export (mock)
  const exportBtn = document.getElementById('export');
  if(exportBtn) {
    exportBtn.addEventListener('click',()=>{
      alert('Export started (mock). Save CSV/Report from backend in real app.');
    });
  }

  // Small entrance animations
  document.querySelectorAll('.card').forEach((c,i)=>{c.style.transform='translateY(6px)';c.style.opacity='0';setTimeout(()=>{c.style.transition='all 420ms cubic-bezier(.2,.9,.2,1)';c.style.transform='translateY(0)';c.style.opacity='1'},120*i)});
});
