import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './LoadingStates.css';

export const NeuralNetworkLoader = ({ isLoading, progress = 0 }) => {
  const [nodes, setNodes] = useState([]);

  useEffect(() => {
    // Generate random neural network nodes
    const generateNodes = () => {
      return Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 300,
        y: Math.random() * 200,
        connections: Math.floor(Math.random() * 3) + 1,
        active: Math.random() > 0.5
      }));
    };
    setNodes(generateNodes());
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div 
          className="neural-loader-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="neural-network-visualization">
            <svg width="300" height="200" className="network-svg">
              {/* Connections */}
              {nodes.map((node, i) => 
                nodes.slice(i + 1).map((targetNode, j) => (
                  <motion.line
                    key={`${i}-${j}`}
                    x1={node.x}
                    y1={node.y}
                    x2={targetNode.x}
                    y2={targetNode.y}
                    stroke="rgba(0, 243, 255, 0.3)"
                    strokeWidth="1"
                    initial={{ pathLength: 0 }}
                    animate={{ 
                      pathLength: 1,
                      stroke: node.active && targetNode.active ? 
                        "rgba(0, 243, 255, 0.8)" : 
                        "rgba(0, 243, 255, 0.2)"
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity, 
                      repeatType: "reverse",
                      delay: (i + j) * 0.1 
                    }}
                  />
                ))
              )}
              
              {/* Nodes */}
              {nodes.map((node) => (
                <motion.circle
                  key={node.id}
                  cx={node.x}
                  cy={node.y}
                  r={node.active ? 6 : 4}
                  fill={node.active ? "#00f3ff" : "#666"}
                  animate={{
                    scale: [1, 1.2, 1],
                    fill: node.active ? 
                      ["#00f3ff", "#ff00ff", "#00f3ff"] : 
                      "#666"
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity,
                    delay: node.id * 0.1
                  }}
                />
              ))}
            </svg>
          </div>

          <div className="loader-content">
            <motion.h3
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              Analyzing Neural Patterns
            </motion.h3>
            
            <div className="progress-container">
              <div className="progress-bar">
                <motion.div 
                  className="progress-fill"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5 }}
                />
                <div className="progress-glow" />
              </div>
              <span className="progress-text">{progress}%</span>
            </div>

            <div className="processing-stages">
              {[
                'Initializing AI Models',
                'Extracting Features', 
                'Deep Analysis',
                'Generating Report'
              ].map((stage, index) => (
                <motion.div
                  key={stage}
                  className={`stage ${progress > index * 25 ? 'active' : ''}`}
                  animate={{
                    opacity: progress > index * 25 ? 1 : 0.3,
                    x: progress > index * 25 ? 0 : -20
                  }}
                >
                  <div className="stage-icon">
                    {progress > index * 25 ? '✓' : '○'}
                  </div>
                  {stage}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const QuantumSpinner = ({ size = 60, color = "#00f3ff" }) => {
  return (
    <div className="quantum-spinner" style={{ width: size, height: size }}>
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={i}
          className="quantum-particle"
          style={{
            background: color,
            transform: `rotate(${i * 45}deg) translateY(-${size / 3}px)`
          }}
          animate={{
            scale: [1, 0.5, 1],
            opacity: [1, 0.3, 1]
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            delay: i * 0.125
          }}
        />
      ))}
    </div>
  );
};

export const MatrixLoader = () => {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    const chars = "DEEPFAKEAIDETECTION01".split('');
    setCharacters(chars);
  }, []);

  return (
    <div className="matrix-loader">
      {Array.from({ length: 20 }).map((_, col) => (
        <div key={col} className="matrix-column" style={{ left: `${col * 5}%` }}>
          {characters.map((char, row) => (
            <motion.span
              key={`${col}-${row}`}
              className="matrix-char"
              initial={{ opacity: 0, y: -20 }}
              animate={{ 
                opacity: [0, 1, 0],
                y: [0, 300, 600]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: col * 0.1 + row * 0.05,
                ease: "linear"
              }}
            >
              {char}
            </motion.span>
          ))}
        </div>
      ))}
    </div>
  );
};

export const PulseLoader = ({ text = "Processing..." }) => {
  return (
    <div className="pulse-loader">
      <motion.div 
        className="pulse-ring"
        animate={{
          scale: [1, 2, 1],
          opacity: [1, 0, 1]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div 
        className="pulse-ring"
        animate={{
          scale: [1, 2, 1],
          opacity: [1, 0, 1]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          delay: 0.5,
          ease: "easeInOut"
        }}
      />
      <div className="pulse-center">
        <motion.span
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          {text}
        </motion.span>
      </div>
    </div>
  );
};