// ============================================================
// AUDIO PROCESSOR - Runs on dedicated audio thread
// ============================================================

class AudioProcessor extends AudioWorkletProcessor {
    constructor() {
        super();
        this.buffer = [];
        this.bufferSize = 0;
        this.sampleRate = sampleRate || 44100;
        this.chunkDuration = 0.1; // 100ms chunks
        this.chunkSize = Math.floor(this.sampleRate * this.chunkDuration);
        
        console.log('[AudioProcessor] Initialized', {
            sampleRate: this.sampleRate,
            chunkSize: this.chunkSize
        });
    }

    process(inputs, outputs, parameters) {
        const input = inputs[0];
        
        if (input && input.length > 0) {
            const channelData = input[0];
            
            // Calculate audio energy
            let energy = 0;
            for (let i = 0; i < channelData.length; i++) {
                energy += Math.abs(channelData[i]);
            }
            energy = energy / channelData.length;
            
            // Add to buffer
            this.buffer.push(new Float32Array(channelData));
            this.bufferSize += channelData.length;
            
            // Send when buffer reaches chunk size
            if (this.bufferSize >= this.chunkSize) {
                this.sendAudio(energy);
            }
        }
        
        return true;
    }

    sendAudio(energy) {
        // Combine buffer
        const combined = new Float32Array(this.bufferSize);
        let offset = 0;
        for (const chunk of this.buffer) {
            combined.set(chunk, offset);
            offset += chunk.length;
        }
        
        // Convert to 16-bit PCM
        const pcm = new Int16Array(combined.length);
        for (let i = 0; i < combined.length; i++) {
            const s = Math.max(-1, Math.min(1, combined[i]));
            pcm[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
        }
        
        // Convert to base64
        const bytes = new Uint8Array(pcm.buffer);
        let binary = '';
        for (let i = 0; i < bytes.length; i++) {
            binary += String.fromCharCode(bytes[i]);
        }
        const base64 = btoa(binary);
        
        // Send to main thread
        this.port.postMessage({
            type: 'pcm',
            data: base64,
            duration: this.bufferSize / this.sampleRate,
            energy: energy,
            sampleRate: this.sampleRate
        });
        
        // Reset buffer
        this.buffer = [];
        this.bufferSize = 0;
    }
}

registerProcessor('audio-processor', AudioProcessor);
