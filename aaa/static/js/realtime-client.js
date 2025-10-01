// static/js/realtime-client.js
class RealTimeCybersecurityClient {
    constructor() {
        this.socket = null;
        this.isConnected = false;
        this.reconnectAttempts = 0;
        this.maxReconnectAttempts = 5;
        this.reconnectDelay = 2000;
        
        this.initializeEventListeners();
        this.connectWebSocket();
    }

    connectWebSocket() {
        try {
            this.socket = io({
                transports: ['websocket', 'polling'],
                upgrade: true,
                forceNew: true
            });

            this.setupSocketEvents();
        } catch (error) {
            console.error('WebSocket connection failed:', error);
            this.handleReconnection();
        }
    }

    setupSocketEvents() {
        // Connection events
        this.socket.on('connect', () => {
            console.log('🔗 Connected to real-time server');
            this.isConnected = true;
            this.reconnectAttempts = 0;
            this.updateConnectionStatus('connected');
            this.showNotification('Connected to real-time monitoring', 'success');
        });

        this.socket.on('disconnect', (reason) => {
            console.log('🔌 Disconnected from server:', reason);
            this.isConnected = false;
            this.updateConnectionStatus('disconnected');
            this.handleReconnection();
        });

        this.socket.on('connect_error', (error) => {
            console.error('WebSocket connection error:', error);
            this.isConnected = false;
            this.updateConnectionStatus('error');
        });

        // Real-time data events
        this.socket.on('network_update', (data) => {
            this.handleNetworkUpdate(data);
        });

        this.socket.on('threat_alert', (data) => {
            this.handleThreatAlert(data);
        });

        this.socket.on('system_metrics', (data) => {
            this.handleSystemMetrics(data);
        });

        this.socket.on('news_alert', (data) => {
            this.handleNewsAlert(data);
        });

        this.socket.on('ai_training_update', (data) => {
            this.handleAITrainingUpdate(data);
        });

        this.socket.on('optimization_update', (data) => {
            this.handleOptimizationUpdate(data);
        });

        this.socket.on('threat_intel_update', (data) => {
            this.handleThreatIntelUpdate(data);
        });

        this.socket.on('client_count_update', (data) => {
            this.updateClientCount(data.connected_clients);
        });

        this.socket.on('threats_cleared', (data) => {
            this.showNotification('All threats have been cleared', 'info');
        });

        this.socket.on('connection_established', (data) => {
            console.log('Server connection established:', data);
        });

        this.socket.on('broadcast_message', (data) => {
            this.handleBroadcastMessage(data);
        });
    }

    handleNetworkUpdate(data) {
        // Update network monitoring UI
        if (typeof updateNetworkCharts === 'function') {
            updateNetworkCharts(data);
        }
        
        // Update network stats display
        this.updateElementContent('#network-bandwidth', `${data.bandwidth_usage} MB/s`);
        this.updateElementContent('#network-latency', `${data.latency_ms} ms`);
        this.updateElementContent('#active-connections', data.active_sockets);
    }

    handleThreatAlert(data) {
        // Add threat to real-time feed
        this.addThreatToFeed(data);
        
        // Show alert notification
        this.showThreatNotification(data);
        
        // Update threat counters
        this.updateThreatCounters();
    }

    handleSystemMetrics(data) {
        // Update system health indicators
        this.updateSystemHealth(data);
        
        // Update performance charts
        if (typeof updatePerformanceCharts === 'function') {
            updatePerformanceCharts(data);
        }
    }

    handleNewsAlert(data) {
        this.addNewsToFeed(data);
    }

    handleAITrainingUpdate(data) {
        this.updateAITrainingProgress(data);
    }

    handleOptimizationUpdate(data) {
        this.showNotification(`System optimized: ${data.performance_gain}% gain`, 'success');
    }

    handleThreatIntelUpdate(data) {
        this.updateThreatIntelligence(data);
    }

    handleBroadcastMessage(data) {
        console.log('Broadcast message:', data);
        // Handle broadcast messages from other clients
    }

    // UI Update Methods
    updateConnectionStatus(status) {
        const statusElement = document.getElementById('connection-status');
        if (statusElement) {
            statusElement.className = `connection-status ${status}`;
            statusElement.textContent = this.getStatusText(status);
        }
    }

    getStatusText(status) {
        const statusMap = {
            'connected': '🟢 Connected',
            'disconnected': '🔴 Disconnected',
            'error': '🟠 Connection Error'
        };
        return statusMap[status] || '⚪ Unknown';
    }

    updateClientCount(count) {
        this.updateElementContent('#connected-clients', count);
    }

    updateElementContent(selector, content) {
        const element = document.querySelector(selector);
        if (element) {
            element.textContent = content;
        }
    }

    addThreatToFeed(threat) {
        const threatFeed = document.getElementById('threat-feed');
        if (!threatFeed) return;

        const threatElement = document.createElement('div');
        threatElement.className = `threat-item ${threat.severity.toLowerCase()} ${threat.false_positive ? 'false-positive' : ''}`;
        threatElement.innerHTML = `
            <div class="threat-header">
                <span class="threat-type">${threat.type}</span>
                <span class="threat-severity ${threat.severity.toLowerCase()}">${threat.severity}</span>
            </div>
            <div class="threat-details">
                <span class="threat-source">${threat.source_ip} → ${threat.destination_ip}</span>
                <span class="threat-time">${threat.timestamp}</span>
            </div>
            <div class="threat-meta">
                <span class="ai-model">AI: ${threat.ai_model}</span>
                <span class="confidence">Confidence: ${(threat.confidence * 100).toFixed(1)}%</span>
                <span class="response">Action: ${threat.response_action}</span>
            </div>
            ${threat.false_positive ? '<div class="false-positive-label">False Positive</div>' : ''}
        `;

        threatFeed.insertBefore(threatElement, threatFeed.firstChild);
        
        // Limit feed length
        while (threatFeed.children.length > 50) {
            threatFeed.removeChild(threatFeed.lastChild);
        }
    }

    addNewsToFeed(news) {
        const newsFeed = document.getElementById('news-feed');
        if (!newsFeed) return;

        const newsElement = document.createElement('div');
        newsElement.className = `news-item ${news.priority.toLowerCase()}`;
        newsElement.innerHTML = `
            <div class="news-header">
                <span class="news-category">${news.category}</span>
                <span class="news-priority ${news.priority.toLowerCase()}">${news.priority}</span>
            </div>
            <div class="news-title">${news.title}</div>
            <div class="news-meta">
                <span class="news-source">Source: ${news.source}</span>
                <span class="news-time">${news.timestamp}</span>
            </div>
        `;

        newsFeed.insertBefore(newsElement, newsFeed.firstChild);
        
        // Limit feed length
        while (newsFeed.children.length > 20) {
            newsFeed.removeChild(newsFeed.lastChild);
        }
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
            </div>
        `;

        // Add to notification container
        const container = document.getElementById('notifications') || this.createNotificationContainer();
        container.appendChild(notification);

        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 5000);
    }

    showThreatNotification(threat) {
        const message = `Threat Detected: ${threat.type} (${threat.severity})`;
        const type = threat.severity.toLowerCase() === 'critical' ? 'error' : 'warning';
        this.showNotification(message, type);
    }

    createNotificationContainer() {
        const container = document.createElement('div');
        container.id = 'notifications';
        container.className = 'notifications-container';
        document.body.appendChild(container);
        return container;
    }

    updateSystemHealth(metrics) {
        // Update CPU, Memory, Disk usage indicators
        this.updateMetricProgress('#cpu-usage', metrics.cpu_percent);
        this.updateMetricProgress('#memory-usage', metrics.memory_percent);
        this.updateMetricProgress('#disk-usage', metrics.disk_percent);
    }

    updateMetricProgress(selector, value) {
        const element = document.querySelector(selector);
        if (element) {
            element.style.width = `${value}%`;
            element.textContent = `${value.toFixed(1)}%`;
            
            // Update color based on value
            if (value > 80) {
                element.className = 'metric-progress high';
            } else if (value > 60) {
                element.className = 'metric-progress medium';
            } else {
                element.className = 'metric-progress low';
            }
        }
    }

    updateThreatCounters() {
        // This would be called from threat alerts to update counters
        // Implementation depends on your specific UI
    }

    updateAITrainingProgress(data) {
        // Update AI training progress indicators
        console.log('AI Training Update:', data);
    }

    updateThreatIntelligence(data) {
        // Update threat intelligence display
        console.log('Threat Intel Update:', data);
    }

    // Client Actions
    requestSystemStatus() {
        if (this.isConnected) {
            this.socket.emit('request_system_status');
        }
    }

    startAITraining() {
        if (this.isConnected) {
            this.socket.emit('start_ai_training');
        }
    }

    optimizeSystem() {
        if (this.isConnected) {
            this.socket.emit('optimize_system');
        }
    }

    sendMessage(message) {
        if (this.isConnected && message.trim()) {
            this.socket.emit('client_message', {
                text: message,
                timestamp: new Date().toISOString()
            });
        }
    }

    // Reconnection Logic
    handleReconnection() {
        if (this.reconnectAttempts < this.maxReconnectAttempts) {
            this.reconnectAttempts++;
            const delay = this.reconnectDelay * this.reconnectAttempts;
            
            console.log(`Attempting to reconnect in ${delay}ms... (Attempt ${this.reconnectAttempts})`);
            
            setTimeout(() => {
                this.connectWebSocket();
            }, delay);
        } else {
            console.error('Max reconnection attempts reached');
            this.showNotification('Unable to connect to real-time server', 'error');
        }
    }

    initializeEventListeners() {
        // Add any DOM event listeners needed
        document.addEventListener('DOMContentLoaded', () => {
            // Initialize any UI components that depend on WebSocket
        });
    }

    // Utility Methods
    disconnect() {
        if (this.socket) {
            this.socket.disconnect();
            this.isConnected = false;
        }
    }

    getConnectionStatus() {
        return this.isConnected ? 'connected' : 'disconnected';
    }
}

// Initialize real-time client when page loads
let realTimeClient;

document.addEventListener('DOMContentLoaded', function() {
    realTimeClient = new RealTimeCybersecurityClient();
    
    // Make client globally available for debugging
    window.realTimeClient = realTimeClient;
    
    // Example: Add event listeners for buttons
    const startTrainingBtn = document.getElementById('start-training-btn');
    if (startTrainingBtn) {
        startTrainingBtn.addEventListener('click', () => {
            realTimeClient.startAITraining();
        });
    }
    
    const optimizeSystemBtn = document.getElementById('optimize-system-btn');
    if (optimizeSystemBtn) {
        optimizeSystemBtn.addEventListener('click', () => {
            realTimeClient.optimizeSystem();
        });
    }
});