import React, { useState, useEffect } from 'react';

const EffectDependenciesDemo = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [timer, setTimer] = useState(0);
  const [logs, setLogs] = useState([]);

  const addLog = (message) => {
    setLogs(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`]);
  };

  // Effect tanpa dependencies
  useEffect(() => {
    addLog('Effect tanpa dependencies dijalankan');
  });

  // Effect mount
  useEffect(() => {
    addLog('Effect mount dijalankan');
    return () => addLog('Cleanup dari mount');
  }, []);

  // Effect [count]
  useEffect(() => {
    addLog(`Effect [count] dijalankan, count=${count}`);
  }, [count]);

  // Effect [name]
  useEffect(() => {
    if (name) addLog(`Effect [name] dijalankan, name=${name}`);
  }, [name]);

  // Effect [count, name]
  useEffect(() => {
    addLog(`Effect [count, name] dijalankan, count=${count}, name=${name}`);
  }, [count, name]);

  // Window resize
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Timer
  useEffect(() => {
    const interval = setInterval(() => setTimer(t => t + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  const resetLogs = () => setLogs([]);

  return (
    <div className="dependencies-demo">
      <h2>Demo Effect Dependencies</h2>

      <div className="controls">
        <div className="control-group">
          <label>Count: {count}</label>
          <button className="btn btn-primary" onClick={() => setCount(c => c + 1)}>+1</button>
        </div>
        <div className="control-group">
          <label>Name:</label>
          <input
            className="text-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ketik nama..."
          />
        </div>
        <div className="control-group">
          <label>Window Width: {windowWidth}px</label>
        </div>
        <div className="control-group">
          <label>Timer: {timer}s</label>
        </div>
        <button className="btn btn-secondary" onClick={resetLogs}>Reset Logs</button>
      </div>

      <div className="explanation">
        <h3>Penjelasan Dependencies:</h3>
        <ul>
          <li>Tanpa dependensi: Run setelah setiap render</li>
          <li>[]: Run sekali saat component mount</li>
          <li>[count]: Run saat count berubah</li>
          <li>[name]: Run saat name berubah</li>
          <li>[count, name]: Run saat count atau name berubah</li>
        </ul>
      </div>

      <div className="logs-container">
        <h3>Logs Eksekusi Efek</h3>
        <div className="logs">
          {logs.slice(-20).map((log, idx) => (
            <div key={idx} className="log-entry">{log}</div>
          ))}
          {logs.length === 0 && <p className="log-entry">Belum ada logs...</p>}
        </div>
        <p className="log-count">Total logs: {logs.length}</p>
      </div>
    </div>
  );
};

export default EffectDependenciesDemo;
