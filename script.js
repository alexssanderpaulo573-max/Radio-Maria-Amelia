class RadioMariaAmelia {
    constructor() {
        this.audio = new Audio();
        this.isPlaying = false;
        this.currentStation = 0;
        
        // ESTAÇÕES - URLs REAIS QUE FUNCIONAM!
        this.stations = [
            {
                name: "🌟 Maria Amélia FM",
                url: "https://stream.zeno.fm/1kdufb7yxqguv" ,
                freq: "87.9 FM - forro"
            },
    
        ];
        
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadStations();
        this.selectStation(0);
        console.log("🚀 Rádio Maria Amélia iniciada!");
    }

    bindEvents() {
        // Play/Pause
        document.getElementById('playPauseBtn').onclick = () => this.togglePlay();
        
        // Volume
        document.getElementById('volumeSlider').oninput = (e) => this.setVolume(e.target.value);
        
        // Progress CORRIGIDO!
        document.getElementById('progressBar').onclick = (e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const progress = (e.clientX - rect.left) / rect.width;
            if (this.audio.duration) {
                this.audio.currentTime = progress * this.audio.duration;
            }
        };
        
        // Controles estações
        document.getElementById('prevBtn').onclick = () => this.prevStation();
        document.getElementById('nextBtn').onclick = () => this.nextStation();
        
        // Audio events
        this.audio.addEventListener('timeupdate', () => this.updateProgress());
        this.audio.addEventListener('loadedmetadata', () => this.updateDuration());
        this.audio.addEventListener('play', () => this.onPlay());
        this.audio.addEventListener('pause', () => this.onPause());
        this.audio.addEventListener('error', (e) => this.onError(e));
    }

    loadStations() {
        const stationsGrid = document.getElementById('stationsGrid');
        stationsGrid.innerHTML = this.stations.map((station, index) => `
            <div class="station-card ${index === this.currentStation ? 'active' : ''}" 
                 onclick="radioApp.selectStation(${index})">
                <div class="station-name">${station.name}</div>
                <div class="station-freq">${station.freq}</div>
            </div>
        `).join('');
    }

    selectStation(index) {
        this.currentStation = index;
        document.getElementById('currentTrack').textContent = this.stations[index].name;
        document.getElementById('currentArtist').textContent = this.stations[index].freq;
        this.loadStations();
        
        if (this.isPlaying) {
            this.play();
        }
        console.log(`📻 Estação selecionada: ${this.stations[index].name}`);
    }

    togglePlay() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }

    play() {
        if (this.currentStation !== null) {
            this.audio.src = this.stations[this.currentStation].url;
            this.audio.play().catch(e => {
                console.error('❌ Erro no áudio:', e);
                document.getElementById('statusText').textContent = '❌ Erro no stream';
            });
        }
    }

    pause() {
        this.audio.pause();
    }

    onPlay() {
        this.isPlaying = true;
        document.getElementById('playIcon').className = 'fas fa-pause';
        document.getElementById('playPauseBtn').style.background = 'linear-gradient(135deg, #4caf50, #45a049)';
        document.getElementById('statusText').textContent = '🔴 Tocando ao vivo';
    }

    onPause() {
        this.isPlaying = false;
        document.getElementById('playIcon').className = 'fas fa-play';
        document.getElementById('playPauseBtn').style.background = 'linear-gradient(135deg, #fff, #f0f0f0)';
        document.getElementById('statusText').textContent = '⏸️ Pausado';
    }

    onError(e) {
        console.error('Erro de stream:', e);
        document.getElementById('statusText').textContent = '🔄 Tentando reconectar...';
        setTimeout(() => this.play(), 2000);
    }

    nextStation() {
        this.currentStation = (this.currentStation + 1) % this.stations.length;
        this.selectStation(this.currentStation);
    }

    prevStation() {
        this.currentStation = (this.currentStation - 1 + this.stations.length) % this.stations.length;
        this.selectStation(this.currentStation);
    }

    setVolume(value) {
        const vol = value / 100;
        this.audio.volume = vol;
        document.getElementById('volumeValue').textContent = value + '%';
        
        // Ícone do volume
        const icon = document.getElementById('volumeIcon');
        if (vol > 0.5) icon.className = 'fas fa-volume-up';
        else if (vol > 0) icon.className = 'fas fa-volume-down';
        else icon.className = 'fas fa-volume-mute';
    }

    updateProgress() {
        if (this.audio.duration) {
            const progress = (this.audio.currentTime / this.audio.duration) * 100;
            document.getElementById('progress').style.width = progress + '%';
            document.querySelector('.time-current').textContent = this.formatTime(this.audio.currentTime);
        }
    }

    updateDuration() {
        document.querySelector('.time-duration').textContent = 'LIVE';
    }

    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
}

// INICIALIZAR APP
const radioApp = new RadioMariaAmelia();
        