document.addEventListener('DOMContentLoaded', () => {
	// elements
	const sidebar = document.getElementById('sidebar');
	const openSidebar = document.getElementById('openSidebar');
	const closeSidebar = document.getElementById('closeSidebar');
	const progressBar = document.getElementById('progressBar');
	const progressText = document.getElementById('progressText');
	const dashboardProgress = document.getElementById('dashboardProgress');
	const summaryProgress = document.getElementById('summaryProgress');
	const completedCount = document.getElementById('completedCount');
	const markComplete = document.getElementById('markComplete');

	// sidebar toggles
	if(openSidebar) openSidebar.addEventListener('click', ()=> sidebar.classList.add('show'));
	if(closeSidebar) closeSidebar.addEventListener('click', ()=> sidebar.classList.remove('show'));

	// progress (persisted)
	const state = JSON.parse(localStorage.getItem('ml_state') || '{}');
	let completed = state.completed || 0;
	let total = 10;

	function updateProgress(){
		const pct = Math.round((completed/total)*100);
		progressBar.style.width = pct + '%';
		progressBar.textContent = pct + '%';
		progressText.textContent = pct + '% Selesai';
		dashboardProgress.textContent = pct + '%';
		summaryProgress.textContent = pct + '%';
		completedCount.textContent = completed;
		localStorage.setItem('ml_state', JSON.stringify({completed}));
	}
	updateProgress();

	markComplete && markComplete.addEventListener('click', ()=>{
		if(completed < total) completed++;
		updateProgress();
	});

	// minimal chat logic
	const chatToggle = document.getElementById('chatToggle');
	const chatPanel = document.getElementById('chatPanel');
	const closeChat = document.getElementById('closeChat');
	const chatForm = document.getElementById('chatForm');
	const userInput = document.getElementById('userInput');
	const chatWindow = document.getElementById('chatWindow');

	function addMessage(text, cls='bot'){
		const el = document.createElement('div');
		el.className = 'message ' + (cls==='user' ? 'user' : 'bot');
		el.textContent = text;
		chatWindow.appendChild(el);
		chatWindow.scrollTop = chatWindow.scrollHeight;
	}

	chatToggle && chatToggle.addEventListener('click', ()=>{
		chatPanel.classList.toggle('d-none');
	});

	closeChat && closeChat.addEventListener('click', ()=> chatPanel.classList.add('d-none'));

	chatForm && chatForm.addEventListener('submit', (e)=>{
		e.preventDefault();
		const txt = userInput.value.trim();
		if(!txt) return;
		addMessage(txt, 'user');
		userInput.value = '';
		// typing indicator
		const tip = document.createElement('div');
		tip.className = 'message bot typing';
		tip.textContent = '...';
		chatWindow.appendChild(tip);
		chatWindow.scrollTop = chatWindow.scrollHeight;
		// fake reply
		setTimeout(()=>{
			chatWindow.removeChild(tip);
			// simple canned reply rules
			const low = txt.toLowerCase();
			let reply = 'Maaf, saya belum paham. Coba tanyakan "ip address" atau "dhcp"';
			if(low.includes('ip')) reply = 'Untuk IP addressing, pastikan subnet dan gateway sudah benar. Butuh contoh konfigurasi?';
			if(low.includes('dhcp')) reply = 'DHCP server: buat pool, assign interface, aktifkan service.';
			if(low.includes('install') || low.includes('instal')) reply = 'Instalasi: gunakan Netinstall atau RouterOS installer sesuai tipe perangkat.';
			addMessage(reply, 'bot');
		}, 700 + Math.random()*800);
	});
});
