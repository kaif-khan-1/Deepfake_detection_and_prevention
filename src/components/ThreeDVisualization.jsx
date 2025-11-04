import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import './ThreeDVisualization.css';

const ThreeDVisualization = ({ type = 'neural-network', isActive = true }) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [nodes, setNodes] = useState([]);

  // Canvas initialization effect - must run first
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Set canvas size with device pixel ratio for better quality
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    
    // Scale the drawing context so everything draws at the correct size
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    
    // Also set the CSS size to match the actual size
    canvas.style.width = rect.width + 'px';
    canvas.style.height = rect.height + 'px';

    // Initialize visualization after canvas is ready
    setTimeout(() => {
      if (type === 'neural-network') {
        initializeNeuralNetwork();
      } else if (type === 'dna-helix') {
        initializeDNAHelix();
      } else if (type === 'particle-system') {
        initializeParticleSystem();
      }

      if (isActive) {
        startAnimation();
      }
    }, 100);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [type, isActive]);

  const initializeNeuralNetwork = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const networkNodes = [];
    const layers = [8, 12, 16, 12, 8, 4];
    const rect = canvas.getBoundingClientRect();
    
    // Fallback if canvas not properly sized
    const canvasWidth = rect.width || canvas.offsetWidth || 400;
    const canvasHeight = rect.height || canvas.offsetHeight || 300;
    
    const layerSpacing = canvasWidth / (layers.length + 1);

    layers.forEach((nodeCount, layerIndex) => {
      const nodeSpacing = canvasHeight / (nodeCount + 1);
      
      for (let nodeIndex = 0; nodeIndex < nodeCount; nodeIndex++) {
        networkNodes.push({
          x: (layerIndex + 1) * layerSpacing,
          y: (nodeIndex + 1) * nodeSpacing,
          z: Math.random() * 100 - 50,
          originalZ: Math.random() * 100 - 50,
          layer: layerIndex,
          index: nodeIndex,
          activation: Math.random(),
          targetActivation: Math.random(),
          connections: []
        });
      }
    });

    // Create connections between adjacent layers
    layers.forEach((_, layerIndex) => {
      if (layerIndex < layers.length - 1) {
        const currentLayer = networkNodes.filter(n => n.layer === layerIndex);
        const nextLayer = networkNodes.filter(n => n.layer === layerIndex + 1);
        
        currentLayer.forEach(node => {
          nextLayer.forEach(nextNode => {
            if (Math.random() > 0.3) { // 70% connection probability
              node.connections.push({
                target: nextNode,
                weight: Math.random() * 2 - 1,
                strength: Math.random()
              });
            }
          });
        });
      }
    });

    setNodes(networkNodes);
  };

  const initializeDNAHelix = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const helixNodes = [];
    const rect = canvas.getBoundingClientRect();
    
    // Fallback if canvas not properly sized
    const canvasWidth = rect.width || canvas.offsetWidth || 400;
    const canvasHeight = rect.height || canvas.offsetHeight || 300;
    
    const centerX = canvasWidth / 2;
    const centerY = canvasHeight / 2;
    const steps = 100;

    for (let i = 0; i < steps; i++) {
      const angle = (i / steps) * Math.PI * 8; // 4 full rotations
      const y = (i / steps) * canvasHeight;
      const radius = 80 + Math.sin(angle * 2) * 20;

      // First strand
      helixNodes.push({
        x: centerX + Math.cos(angle) * radius,
        y: y,
        z: Math.sin(angle) * radius,
        originalY: y,
        angle: angle,
        strand: 0,
        step: i,
        baseType: Math.floor(Math.random() * 4) // A, T, G, C
      });

      // Second strand (opposite)
      helixNodes.push({
        x: centerX + Math.cos(angle + Math.PI) * radius,
        y: y,
        z: Math.sin(angle + Math.PI) * radius,
        originalY: y,
        angle: angle + Math.PI,
        strand: 1,
        step: i,
        baseType: Math.floor(Math.random() * 4)
      });
    }

    setNodes(helixNodes);
  };

  const initializeParticleSystem = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const particles = [];
    const particleCount = 200;
    const rect = canvas.getBoundingClientRect();
    
    // Fallback if canvas not properly sized
    const canvasWidth = rect.width || canvas.offsetWidth || 400;
    const canvasHeight = rect.height || canvas.offsetHeight || 300;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvasWidth,
        y: Math.random() * canvasHeight,
        z: Math.random() * 200 - 100,
        originalX: Math.random() * canvasWidth,
        originalY: Math.random() * canvasHeight,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        vz: (Math.random() - 0.5) * 2,
        size: Math.random() * 4 + 1,
        life: Math.random(),
        maxLife: Math.random() * 100 + 50,
        color: Math.random()
      });
    }

    setNodes(particles);
  };

  const startAnimation = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let frame = 0;

    const animate = () => {
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.1)';
      ctx.fillRect(0, 0, rect.width, rect.height);

      frame += 0.02;

      if (type === 'neural-network') {
        animateNeuralNetwork(ctx, frame);
      } else if (type === 'dna-helix') {
        animateDNAHelix(ctx, frame);
      } else if (type === 'particle-system') {
        animateParticleSystem(ctx, frame);
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();
  };

  const animateNeuralNetwork = (ctx, frame) => {
    // Update node activations
    nodes.forEach(node => {
      node.targetActivation = 0.5 + 0.5 * Math.sin(frame + node.layer * 0.5 + node.index * 0.2);
      node.activation += (node.targetActivation - node.activation) * 0.1;
      
      // Add mouse interaction
      const dx = mousePos.x - node.x;
      const dy = mousePos.y - node.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance < 100) {
        const force = (100 - distance) / 100;
        node.z = node.originalZ + force * 30;
      } else {
        node.z += (node.originalZ - node.z) * 0.1;
      }
    });

    // Draw connections
    nodes.forEach(node => {
      node.connections.forEach(connection => {
        const opacity = (node.activation + connection.target.activation) * 0.5;
        const strength = connection.strength * opacity;
        
        ctx.strokeStyle = `rgba(0, 243, 255, ${strength * 0.5})`;
        ctx.lineWidth = strength * 2;
        ctx.beginPath();
        ctx.moveTo(node.x, node.y);
        ctx.lineTo(connection.target.x, connection.target.y);
        ctx.stroke();

        // Add flowing energy effect
        const progress = (frame * 2 + connection.strength * 10) % 1;
        const energyX = node.x + (connection.target.x - node.x) * progress;
        const energyY = node.y + (connection.target.y - node.y) * progress;
        
        ctx.fillStyle = `rgba(0, 243, 255, ${strength})`;
        ctx.beginPath();
        ctx.arc(energyX, energyY, 2 * strength, 0, Math.PI * 2);
        ctx.fill();
      });
    });

    // Draw nodes
    nodes.forEach(node => {
      const size = 4 + node.activation * 6 + (node.z / 50) * 2;
      const opacity = 0.6 + node.activation * 0.4;
      
      // Node glow
      const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, size * 2);
      gradient.addColorStop(0, `rgba(0, 243, 255, ${opacity})`);
      gradient.addColorStop(0.5, `rgba(0, 243, 255, ${opacity * 0.5})`);
      gradient.addColorStop(1, 'rgba(0, 243, 255, 0)');
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(node.x, node.y, size * 2, 0, Math.PI * 2);
      ctx.fill();

      // Core node
      ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
      ctx.beginPath();
      ctx.arc(node.x, node.y, size, 0, Math.PI * 2);
      ctx.fill();
    });
  };

  const animateDNAHelix = (ctx, frame) => {
    const baseColors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4'];
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    const centerX = (rect.width || canvas.offsetWidth || 400) / 2;
    
    nodes.forEach((node, index) => {
      // Rotate the helix
      const newAngle = node.angle + frame;
      const radius = 80 + Math.sin(newAngle * 2) * 20;
      
      node.x = centerX + Math.cos(newAngle) * radius;
      node.z = Math.sin(newAngle) * radius;

      // Draw base connections
      if (node.strand === 0 && index < nodes.length - 2) {
        const partner = nodes[index + 1]; // Next node should be the partner
        if (partner && partner.strand === 1 && partner.step === node.step) {
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(partner.x, partner.y);
          ctx.stroke();
        }
      }

      // Draw the base
      const size = 6 + Math.sin(frame + node.step * 0.1) * 2;
      const color = baseColors[node.baseType];
      const opacity = 0.8 + 0.2 * Math.sin(frame + node.step * 0.2);

      ctx.fillStyle = color.replace(')', `, ${opacity})`).replace('rgb', 'rgba');
      ctx.beginPath();
      ctx.arc(node.x, node.y, size, 0, Math.PI * 2);
      ctx.fill();

      // Add glow effect
      const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, size * 2);
      gradient.addColorStop(0, color.replace(')', `, ${opacity * 0.5})`).replace('rgb', 'rgba'));
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(node.x, node.y, size * 2, 0, Math.PI * 2);
      ctx.fill();
    });
  };

  const animateParticleSystem = (ctx, frame) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    const canvasWidth = rect.width || canvas.offsetWidth || 400;
    const canvasHeight = rect.height || canvas.offsetHeight || 300;
    
    nodes.forEach((particle, index) => {
      // Update position
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.z += particle.vz;
      
      // Gravity and boundaries
      if (particle.x < 0 || particle.x > canvasWidth) particle.vx *= -0.8;
      if (particle.y < 0 || particle.y > canvasHeight) particle.vy *= -0.8;
      if (particle.z < -100 || particle.z > 100) particle.vz *= -0.8;

      // Mouse attraction
      const dx = mousePos.x - particle.x;
      const dy = mousePos.y - particle.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance < 150) {
        const force = (150 - distance) / 150 * 0.02;
        particle.vx += (dx / distance) * force;
        particle.vy += (dy / distance) * force;
      }

      // Life cycle
      particle.life += 1;
      if (particle.life > particle.maxLife) {
        particle.x = Math.random() * canvasWidth;
        particle.y = Math.random() * canvasHeight;
        particle.life = 0;
      }

      // Draw particle
      const lifeRatio = 1 - (particle.life / particle.maxLife);
      const size = particle.size * lifeRatio;
      const hue = (particle.color * 360 + frame * 50) % 360;
      const opacity = lifeRatio * 0.8;

      ctx.fillStyle = `hsla(${hue}, 70%, 60%, ${opacity})`;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, size, 0, Math.PI * 2);
      ctx.fill();

      // Draw trails
      ctx.fillStyle = `hsla(${hue}, 70%, 60%, ${opacity * 0.3})`;
      ctx.beginPath();
      ctx.arc(particle.x - particle.vx * 5, particle.y - particle.vy * 5, size * 0.5, 0, Math.PI * 2);
      ctx.fill();
    });
  };

  const handleMouseMove = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };



  // Add resize observer to handle window resize
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const { width, height } = entry.contentRect;
        const dpr = window.devicePixelRatio || 1;
        
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        
        const ctx = canvas.getContext('2d');
        ctx.scale(dpr, dpr);
        
        canvas.style.width = width + 'px';
        canvas.style.height = height + 'px';
        
        // Reinitialize nodes with new dimensions
        if (type === 'neural-network') {
          initializeNeuralNetwork();
        } else if (type === 'dna-helix') {
          initializeDNAHelix();
        } else if (type === 'particle-system') {
          initializeParticleSystem();
        }
      }
    });

    resizeObserver.observe(canvas);

    return () => {
      resizeObserver.disconnect();
    };
  }, [type]);

  const visualizationNames = {
    'neural-network': 'Neural Network',
    'dna-helix': 'DNA Helix',
    'particle-system': 'Particle System'
  };

  return (
    <motion.div 
      className={`three-d-visualization ${type}`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="visualization-header">
        <h3>{visualizationNames[type]}</h3>
        <div className="visualization-controls">
          <div className={`status-indicator ${isActive ? 'active' : 'inactive'}`}>
            {isActive ? '🟢 Active' : '🔴 Inactive'}
          </div>
        </div>
      </div>
      
      <canvas
        ref={canvasRef}
        className="visualization-canvas"
        onMouseMove={handleMouseMove}
      />
      
      <div className="visualization-info">
        <div className="info-item">
          <span className="info-label">Nodes:</span>
          <span className="info-value">{nodes.length}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Type:</span>
          <span className="info-value">{type.replace('-', ' ')}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Interactive:</span>
          <span className="info-value">Yes</span>
        </div>
      </div>
    </motion.div>
  );
};

export default ThreeDVisualization;