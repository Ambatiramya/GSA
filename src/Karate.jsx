// Karate.jsx
import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation, Link } from 'react-router-dom';
import { Eye, Target } from "lucide-react";
import logo from './assets/logo.png';

import { FaYoutube, FaInstagram, FaFacebook, FaWhatsapp, FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import award from './assets/award.jpeg';
import award1 from './assets/award1.jpeg';
import award2 from './assets/award2.jpeg';
import award3 from './assets/award3.jpeg';
import award5 from './assets/award5.jpeg';
import award15 from './assets/award15.jpeg';
import karate1 from './assets/karate1.jpeg';
import karate18 from './assets/karate18.jpeg';
import karate15 from './assets/karate15.jpeg';
import karate14 from './assets/karate14.jpeg';
import karate4 from './assets/karate4.jpeg';
import karate from './assets/karate.jpeg';
import karate6 from './assets/karate6.jpeg';
import karatez from './assets/karate-z.png'
import karate8 from './assets/karate8.jpeg';
import karate9 from './assets/karate9.jpeg';
import karate10 from './assets/karate10.jpeg';
import karate16 from './assets/karate16.jpeg';
import karate12 from './assets/karate12.jpeg';
import karate13 from './assets/karate13.jpeg';
import karate1z from './assets/karate1z.png';
import karaten1 from './assets/karaten1.jpeg';
import karaten2 from './assets/karaten2.jpeg';
import karaten3 from './assets/karaten3.jpeg';

//yoga//
import yoga from './assets/yoga.jpeg';
import yoga2 from './assets/yoga2.png';
import yoga16 from './assets/yoga16.jpeg';
import yoga3 from './assets/yoga3.jpeg';
import yoga4 from './assets/yoga4.jpeg';
import yoga17 from './assets/yoga17.jpeg';
import yoga18 from './assets/yoga18.jpeg';
import yoga5 from './assets/yoga5.jpeg';
import yoga6 from './assets/yoga6.jpeg';
import yoga7 from './assets/yoga7.jpeg';
import yoga8 from './assets/yoga8.jpeg';
import yoga9 from './assets/yoga9.jpeg';
import yoga12 from './assets/yoga12.jpeg';
import yoga19 from './assets/yoga19.jpeg';
import yoga20 from './assets/yoga20.jpeg';
import yoga13 from './assets/yoga13.jpeg';
import yoga22 from './assets/yoga22.jpeg';
import yoga23 from './assets/yoga23.jpeg';
import yoga24 from './assets/yoga24.jpeg';
import yoga25 from './assets/yoga25.jpeg';
import yoga26 from './assets/yoga26.jpeg';
import yoga27 from './assets/yoga27.jpeg';
import yoga28 from './assets/yoga28.jpeg';
import yogan1 from './assets/yogan1.jpeg';
import yogan2 from './assets/yogan2.jpeg';
import yogan3 from './assets/yogan3.jpeg';
import yogan4 from './assets/yogan4.jpeg';
import yogan5 from './assets/yogan5.jpeg';
import yogan6 from './assets/yogan6.jpeg';
import yogan7 from './assets/yogan7.jpeg';
import yogan8 from './assets/yogan8.jpeg';
import yogan9 from './assets/yogan9.jpeg';
import yogan10 from './assets/yogan10.jpeg';
import yogan11 from './assets/yogan11.jpeg';

import weapon from './assets/weapon.jpeg';
import event from './assets/event.jpeg';

import th1 from "./assets/th1.jpeg";
import th2 from "./assets/th2.jpeg";
import th3 from "./assets/th3.jpeg";
import th4 from "./assets/th4.jpeg";
import th5 from "./assets/th5.jpeg";
import th6 from "./assets/th6.jpeg";
import th7 from "./assets/th7.jpeg";

import rakesh from './assets/rakesh.jpeg';
import sonali from './assets/Sonali.jpeg';
import chankya from './assets/Chanakya.jpeg';
import anusha from './assets/anusha.jpeg';

import karatez1 from './assets/karatez.png';
import fitz from './assets/fitz.png';
import nutrution from './assets/nutrution.jpeg';

//ACHIVEMNETS//
import CISCE2024 from './assets/CISCE2024.jpeg';
import CISCE2025 from './assets/CISCE2025.jpeg';
import karateAch1 from './assets/karateAch (1).jpeg'
import karateAch2 from './assets/karateAch (2).jpeg';
import karateAch3 from './assets/karateAch (3).jpeg';
import karateAch4 from './assets/karateAch (4).jpeg';
import karateAch5 from './assets/karateAch (5).jpeg';
import karateAch6 from './assets/karateAch (6).jpeg';
import karateAch7 from './assets/karateAch (7).jpeg';
import karateAch8 from './assets/karateAch (8).jpeg';
import karateAch9 from './assets/karateAch (9).jpeg';
import karateAch10 from './assets/karateAch (10).jpeg';
import yogaAch1 from './assets/yogaAch (1).jpeg';
import yogaAch2 from './assets/yogaAch (2).jpeg';
import yogaAch3 from './assets/yogaAch (3).jpeg';
import yogaAch4 from './assets/yogaAch (4).jpeg';
import yogaAch5 from './assets/yogaAch (5).jpeg';
import yogaAch6 from './assets/yogaAch (6).jpeg';
import yogaAch7 from './assets/yogaAch (7).jpeg';
import yogaAch8 from './assets/yogaAch (8).jpeg';
import yogaAch9 from './assets/yogaAch (9).jpeg';
import yogaAch10 from './assets/yogaAch (10).jpeg';
import yogaAch11 from './assets/yogaAch (11).jpeg';
import yogaAch12 from './assets/yogaAch (12).jpeg';
import yogaAch13 from './assets/yogaAch (13).jpeg';
import yogaAch14 from './assets/yogaAch (14).jpeg';
import yogaAch15 from './assets/yogaAch (15).jpeg';
import yogaAch16 from './assets/yogaAch (16).jpeg';
import yogaAch17 from './assets/yogaAch (17).jpeg';
import ugadiposter from './assets/ugadiposter.jpeg';

// Create eventsImages array
const eventsImages = [award, award1, award2, award3, award5, award15];

// --- THEME COLORS ---
const theme = {
  primary: '#B11226',
  secondary: '#111111',
  wellness: '#1F7A4C',
  background: '#F5F5F5',
  accent: '#F2B705',
  white: '#FFFFFF',
  text: '#333333',
  lightText: '#666666',
  fontFamily: "'Poppins', 'Segoe UI', Roboto, sans-serif",
};

// --- GLOBAL STYLES ---
const globalStyles = {
  container: {
    fontFamily: theme.fontFamily,
    color: theme.text,
    backgroundColor: theme.background,
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
  },
  pageWrapper: {
    flex: 1,
    padding: '40px 20px',
    maxWidth: '1200px',
    margin: '0 auto',
    width: '100%',
    boxSizing: 'border-box',
  },
  heading1: {
    fontSize: 'clamp(2rem, 5vw, 3.5rem)',
    color: theme.white,
    marginBottom: '20px',
    fontWeight: '700',
    textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
    animation: 'glow 2s ease-in-out infinite',
  },
  heading2: {
    fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
    color: theme.secondary,
    marginBottom: '20px',
    borderBottom: `4px solid ${theme.primary}`,
    display: 'inline-block',
    paddingBottom: '8px',
    fontWeight: '600',
    position: 'relative',
    overflow: 'hidden',
  },
  heading3: {
    fontSize: 'clamp(1.5rem, 3.5vw, 2rem)',
    color: theme.secondary,
    marginBottom: '15px',
    fontWeight: '600',
    background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    display: 'inline-block',
  },
  paragraph: {
    fontSize: 'clamp(1rem, 2.5vw, 1.1rem)',
    lineHeight: '1.7',
    color: theme.lightText,
    marginBottom: '15px',
  },
  button: {
    background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`,
    color: theme.white,
    padding: '12px 24px',
    fontSize: '1rem',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 10px rgba(177, 18, 38, 0.3)',
    position: 'relative',
    overflow: 'hidden',
  },
  buttonOutline: {
    background: 'transparent',
    color: theme.primary,
    padding: '12px 24px',
    fontSize: '1rem',
    border: `2px solid ${theme.primary}`,
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'all 0.3s ease',
  },
  whatsappButton: {
    background: 'linear-gradient(135deg, #25D366, #128C7E)',
    color: theme.white,
    padding: '12px 24px',
    fontSize: '1rem',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: '600',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    textDecoration: 'none',
  },
  card: {
    backgroundColor: theme.white,
    borderRadius: '10px',
    padding: '25px',
    boxShadow: '0 5px 15px rgba(0,0,0,0.08)',
    transition: 'transform 0.3s ease, boxShadow 0.3s ease',
  },
  badge: {
    padding: '5px 12px',
    borderRadius: '20px',
    fontSize: '0.8rem',
    fontWeight: '600',
    color: theme.white,
    display: 'inline-block',
    marginBottom: '10px',
  }
};

// Add this new component for the Ugadi popup
const UgadiPopup = ({ onClose }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    // Auto close after 5 seconds
    const timer = setTimeout(() => {
      setIsVisible(false);
      onClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const handleClose = () => {
    setIsVisible(false);
    onClose();
  };

  if (!isVisible) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        animation: 'fadeIn 0.3s ease',
      }}
      onClick={handleClose}
    >
      <div
        style={{
          position: 'relative',
          maxWidth: '90%',
          maxHeight: '90%',
          backgroundColor: theme.white,
          borderRadius: '15px',
          padding: '20px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
          animation: 'zoomIn 0.5s ease',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleClose}
          style={{
            position: 'absolute',
            top: '-10px',
            right: '-10px',
            width: '35px',
            height: '35px',
            borderRadius: '50%',
            backgroundColor: theme.primary,
            color: theme.white,
            border: 'none',
            fontSize: '20px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
            zIndex: 1,
            transition: 'all 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'scale(1.1)';
            e.target.style.backgroundColor = theme.accent;
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'scale(1)';
            e.target.style.backgroundColor = theme.primary;
          }}
        >
          ✕
        </button>

        {!imageError ? (
          <img
            src={ugadiposter}
            alt="Ugadi Greetings"
            style={{
              maxWidth: '100%',
              maxHeight: '80vh',
              objectFit: 'contain',
              borderRadius: '10px',
            }}
            onError={() => setImageError(true)}
          />
        ) : (
          <div
            style={{
              padding: '40px',
              textAlign: 'center',
              color: theme.primary,
              fontSize: '1.2rem',
            }}
          >
            🎉 Happy Ugadi! 🎉
            <br />
            <span style={{ fontSize: '1rem', color: theme.text, marginTop: '10px', display: 'block' }}>
              Wishing you a prosperous new year!
            </span>
          </div>
        )}

        {/* Progress bar */}
        <div
          style={{
            position: 'absolute',
            bottom: '10px',
            left: '20px',
            right: '20px',
            height: '4px',
            backgroundColor: '#f0f0f0',
            borderRadius: '2px',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              backgroundColor: theme.primary,
              animation: 'shrinkProgress 5s linear forwards',
            }}
          />
        </div>
      </div>
    </div>
  );
};

// --- ANIMATION COMPONENTS ---
const FadeIn = ({ children, delay = 0 }) => {
  const [isVisible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [delay]);

  return (
    <div
      ref={ref}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
        transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
        width: '100%',
      }}
    >
      {children}
    </div>
  );
};

const HoverCard = ({ children }) => {
  const [hover, setHover] = useState(false);

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        padding: "28px",
        borderRadius: "16px",
        background: "#ffffff",
        border: hover
          ? "2px solid transparent"
          : "2px solid transparent",
        background: hover
          ? "linear-gradient(#fff, #fff) padding-box, linear-gradient(135deg, #4f9cff, #00c6ff) border-box"
          : "#fff",
        transform: hover ? "translateY(-5px)" : "none",
        transition: "all 0.3s ease",
      }}
    >
      {children}
    </div>
  );
};

const FloatingWhatsApp = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <a
      href="https://wa.me/918328306439?text=Hello%2C%20I'm%20interested%20in%20your%20academy"
      target="_blank"
      rel="noopener noreferrer"
      style={{
        position: 'fixed',
        bottom: '30px',
        right: '30px',
        background: 'linear-gradient(135deg, #25D366, #128C7E)',
        color: theme.white,
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '30px',
        boxShadow: isHovered
          ? '0 10px 30px rgba(37, 211, 102, 0.6)'
          : '0 5px 20px rgba(37, 211, 102, 0.4)',
        cursor: 'pointer',
        zIndex: 1000,
        transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        textDecoration: 'none',
        transform: isHovered ? 'scale(1.1) rotate(5deg)' : 'scale(1) rotate(0)',
        animation: 'pulse 2s infinite',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <FaWhatsapp />
    </a>
  );
};

// --- HOME PAGE ---
const Home = () => {
  const navigate = useNavigate();
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const highlights = [
    { icon: '🥋', title: 'Karate Training', desc: 'Professional martial arts with focus on discipline and self-defense', color: theme.primary, image: karatez1 },
    { icon: '🧘', title: 'Yoga & Wellness', desc: 'Improve flexibility, breathing, and mental peace', color: theme.wellness, image: yoga2 },
    { icon: '⚔️', title: 'Weapon Training', desc: 'Nunchaku, Karasamu & traditional weapons', color: theme.accent, image: weapon },
    { icon: '💪', title: 'Fitness & Nutrition', desc: 'Strength training & diet guidance', color: theme.secondary, image: nutrution },
  ];

  return (
    <div>
      {/* Hero Section */}
      <div style={{
        background: `linear-gradient(135deg, rgba(177,18,38,0.85) 0%, rgba(0,0,0,0.75) 100%)`,
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '20px',
        color: '#fff',
        overflow: 'hidden',
      }}>
        {/* Background Image with overlay effect */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 0,
        }}>
          <div style={{
            width: '100%',
            height: '100%',
            backgroundImage: `url(${karate1z})`,
            backgroundSize: 'cover',
            backgroundPosition: 'top center',
            opacity: 0.6,
            filter: 'brightness(0.7) contrast(1.2)',
            transform: 'scale(1.1)',
            animation: 'slowZoom 20s infinite alternate',
          }} />
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.6) 100%)',
          }} />
        </div>

        <div style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', width: '100%' }}>
          <FadeIn>
            <h1 style={globalStyles.heading1}>Gundadi Sports Academy</h1>

            <p style={{
              ...globalStyles.paragraph,
              fontSize: 'clamp(1.2rem, 3.5vw, 1.5rem)',
              color: theme.white,
              maxWidth: '800px',
              margin: '0 auto 30px',
              textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
              fontWeight: '500',
            }}>
              Train Strong • Live Healthy • Build Discipline
            </p>

            <p style={{
              ...globalStyles.paragraph,
              fontSize: 'clamp(1rem, 2.8vw, 1.2rem)',
              color: '#f0f0f0',
              maxWidth: '900px',
              margin: '0 auto 40px',
              textShadow: '1px 1px 2px rgba(0,0,0,0.5)',
              lineHeight: '1.8',
            }}>
              At Gundadi Sports Academy, we focus on developing physical strength, mental focus, discipline,
              and healthy lifestyle habits through professional training in Karate, Yoga, Weapon Training, Fitness, and Nutrition Education.
            </p>

            <div style={{
              display: 'flex',
              gap: '20px',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}>
              <button
                style={{
                  ...globalStyles.button,
                  padding: '15px 40px',
                  fontSize: '1.2rem',
                  borderRadius: '50px',
                  boxShadow: '0 10px 30px rgba(177,18,38,0.5)',
                }}
                onClick={() => navigate('/admission')}
              >
                Join Now
              </button>

              <button
                style={{
                  ...globalStyles.buttonOutline,
                  padding: '15px 40px',
                  fontSize: '1.2rem',
                  borderRadius: '50px',
                  background: 'rgba(255,255,255,0.1)',
                  backdropFilter: 'blur(5px)',
                  borderColor: theme.white,
                  color: theme.white,
                }}
                onClick={() => navigate('/classes')}
              >
                View Programs
              </button>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Highlights Section */}
      <div style={globalStyles.pageWrapper}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={globalStyles.heading2}>Our Training Programs</h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns:
            windowWidth > 1200 ? 'repeat(4, 1fr)' :
              windowWidth > 768 ? 'repeat(2, 1fr)' : '1fr',
          gap: '20px',
        }}>
          {highlights.map((item, index) => (
            <HoverCard key={index}>
              <div style={{
                height: windowWidth > 768 ? '200px' : '180px',
                width: '100%',
                overflow: 'hidden',
                borderRadius: '8px',
                marginBottom: '15px',
              }}>
                <div style={{
                  width: '100%',
                  height: '100%',
                  backgroundImage: `url(${item.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat',
                  transition: 'transform 0.4s ease',
                }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.08)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                />
              </div>

              <div style={{ fontSize: '2rem', marginBottom: '10px' }}>
                {item.icon}
              </div>

              <h3 style={{
                color: item.color,
                marginBottom: '10px',
                fontSize: windowWidth > 768 ? '1.2rem' : '1.1rem'
              }}>
                {item.title}
              </h3>

              <p style={{
                ...globalStyles.paragraph,
                fontSize: windowWidth > 768 ? '0.95rem' : '0.9rem'
              }}>
                {item.desc}
              </p>
            </HoverCard>
          ))}
        </div>

        {/* About */}
        <div style={{
          marginTop: '60px',
          background: theme.white,
          padding: 'clamp(20px, 5vw, 40px)',
          borderRadius: '15px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
        }}>
          <h2 style={globalStyles.heading2}>About Our Academy</h2>
          <p style={globalStyles.paragraph}>
            Gundadi Sports Academy is a professional training institute committed to improving students' fitness,
            self-defense skills, mental concentration, and overall well-being.
          </p>
        </div>

        {/* Philosophy */}
        <div style={{
          marginTop: '40px',
          background: theme.secondary,
          color: theme.white,
          padding: 'clamp(20px, 5vw, 40px)',
          borderRadius: '15px',
        }}>
          <h2 style={{ ...globalStyles.heading2, color: theme.white }}>
            Our Training Philosophy
          </h2>

          <p style={{ color: '#e0e0e0' }}>
            “40% Spirituality • 30% Passion • 30% Skill — The Formula for True Excellence.”
          </p>
        </div>
      </div>
    </div>
  );
};

// --- ABOUT US PAGE ---
const About = () => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth <= 768;

  return (
    <div style={globalStyles.pageWrapper}>
      <FadeIn>
        <h2 style={globalStyles.heading2}>About Gundadi Sports Academy</h2>

        {/* Academy Story */}
        <div style={{ marginBottom: '40px' }}>
          <h3 style={globalStyles.heading3}>Our Academy Story</h3>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '40px',
            alignItems: 'flex-start',
            background: theme.white,
            padding: '30px',
            borderRadius: '15px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
          }}>
            <div style={{ flex: '1 1 400px' }}>
              <p style={{ ...globalStyles.paragraph, fontSize: '1.1rem' }}>
                Gundadi Sports Academy was founded with a strong passion for sports, discipline, and community service.
                Our journey into the field of martial arts and fitness comes from a family background deeply connected
                to sports and physical training.
              </p>
              <p style={{ ...globalStyles.paragraph, fontSize: '1.1rem', fontStyle: 'italic', borderLeft: `4px solid ${theme.primary}`, paddingLeft: '20px' }}>
                “The inspiration for this academy started from my Mother and Mentors, who guided and encouraged me, creating a strong connection to sports and
                physical activities. Growing up in such an environment developed a natural interest in fitness, martial arts, yoga, and discipline-based training.”
              </p>
              <p style={{ ...globalStyles.paragraph, fontSize: '1.1rem' }}>
                Today, Gundadi Sports Academy stands as a place where students learn not only physical skills but
                also discipline, respect, courage, and leadership.
              </p>
            </div>
            <div style={{ flex: '1 1 300px' }}>
              <img
                src={weapon}
                alt="Training Session"
                style={{
                  width: '100%',
                  borderRadius: '10px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
                  transition: 'transform 0.3s ease',
                }}
                onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
              />
            </div>
          </div>
        </div>

        {/* Trainer Profile - G. Rakesh Kumar */}
        <div style={{ marginBottom: '50px' }}>
          <h3 style={globalStyles.heading3}>Meet Your Trainer: G. Rakesh Kumar</h3>
          <div style={{
            background: theme.white,
            padding: isMobile ? '20px' : '30px',
            borderRadius: '15px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
          }}>
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '40px',
              alignItems: 'center'
            }}>
              <div style={{
                flex: '1 1 300px',
                textAlign: 'center'
              }}>
                <div style={{
                  width: isMobile ? '200px' : '250px',
                  height: isMobile ? '200px' : '250px',
                  margin: '0 auto',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  border: `4px solid ${theme.primary}`,
                  boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#f5f5f5',
                }}>
                  <img
                    src={rakesh}
                    alt="G. Rakesh Kumar"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      borderRadius: '50%',
                      transition: 'transform 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'scale(1.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'scale(1)';
                    }}
                  />
                </div>
              </div>
              <div style={{ flex: '2 1 400px' }}>
                <p style={globalStyles.paragraph}>
                  <strong>Martial Arts & Yoga Trainer with 20+ years of experience</strong>
                </p>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '15px',
                  marginTop: '20px'
                }}>
                  {[
                    '🥋 Karate Training',
                    '🥋 Taekwondo Training',
                    '🧘 International Yoga Teacher',
                    '🥗 Certified Nutritionist',
                    '⛑ First Aid & BFRC',
                    '🚒 Disaster Response Training'
                  ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ color: theme.wellness, fontSize: '1.2rem' }}>✓</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Trainer Profile - Gundadi Anusha */}
        <div style={{ marginBottom: '50px' }}>
          <h3 style={globalStyles.heading3}>Meet Your Trainer: Gundadi Anusha</h3>
          <div style={{
            background: theme.white,
            padding: isMobile ? '20px' : '30px',
            borderRadius: '15px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
          }}>
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '40px',
              alignItems: 'center'
            }}>
              <div style={{
                flex: '1 1 300px',
                textAlign: 'center'
              }}>
                <div style={{
                  width: isMobile ? '200px' : '250px',
                  height: isMobile ? '200px' : '250px',
                  margin: '0 auto',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  border: `4px solid ${theme.primary}`,
                  boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#f5f5f5',
                }}>
                  <img
                    src={anusha}
                    alt="Gundadi Anusha"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      borderRadius: '50%',
                      transition: 'transform 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'scale(1.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'scale(1)';
                    }}
                  />
                </div>
              </div>
              <div style={{ flex: '2 1 400px' }}>
                <p style={globalStyles.paragraph}>
                  <strong>Yoga and CrossFit Trainer - 9 years of Experience</strong>
                </p>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '15px',
                  marginTop: '20px'
                }}>
                  {[

                    '🧘 Yoga &  CrossFit Trainer',
                  ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ color: theme.wellness, fontSize: '1.2rem' }}>✓</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Trainer Profile - Gundadi Sonali */}
        <div style={{ marginBottom: '50px' }}>
          <h3 style={globalStyles.heading3}>Meet Your Trainer: Gundadi Sonali</h3>
          <div style={{
            background: theme.white,
            padding: isMobile ? '20px' : '30px',
            borderRadius: '15px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
          }}>
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '40px',
              alignItems: 'center'
            }}>
              <div style={{
                flex: '1 1 300px',
                textAlign: 'center'
              }}>
                <div style={{
                  width: isMobile ? '200px' : '250px',
                  height: isMobile ? '200px' : '250px',
                  margin: '0 auto',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  border: `4px solid ${theme.primary}`,
                  boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#f5f5f5',
                }}>
                  <img
                    src={sonali}
                    alt="Gundadi Sonali"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      borderRadius: '50%',
                      transition: 'transform 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'scale(1.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'scale(1)';
                    }}
                  />
                </div>
              </div>
              <div style={{ flex: '2 1 400px' }}>
                <p style={globalStyles.paragraph}>
                  <strong>Karate and Yoga Trainer - 10 years of experience</strong>
                </p>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '15px',
                  marginTop: '20px'
                }}>
                  {[
                    '🥋 Karate Trainer ',
                    '🧘 Yoga Trainer',

                  ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ color: theme.wellness, fontSize: '1.2rem' }}>✓</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trainer Profile - N. Chanakya */}
        <div style={{ marginBottom: '50px' }}>
          <h3 style={globalStyles.heading3}>Meet Your Trainer: N. Chanakya</h3>
          <div style={{
            background: theme.white,
            padding: isMobile ? '20px' : '30px',
            borderRadius: '13px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
          }}>
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '40px',
              alignItems: 'center'
            }}>
              <div style={{
                flex: '1 1 300px',
                textAlign: 'center'
              }}>
                <div style={{
                  width: isMobile ? '200px' : '250px',
                  height: isMobile ? '200px' : '250px',
                  margin: '0 auto',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  border: `4px solid ${theme.primary}`,
                  boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#f5f5f5',
                }}>
                  <img
                    src={chankya}
                    alt="N. Chanakya"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      borderRadius: '50%',
                      transition: 'transform 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'scale(1.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'scale(1)';
                    }}
                  />
                </div>
              </div>
              <div style={{ flex: '2 1 400px' }}>
                <p style={globalStyles.paragraph}>
                  <strong>Karate Trainer - 2 years of experience</strong>
                </p>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '15px',
                  marginTop: '20px'
                }}>
                  {[
                    '🥋 Karate Trainer',

                  ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ color: theme.wellness, fontSize: '1.2rem' }}>✓</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Philosophy */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "30px",
            marginTop: "40px",
          }}
        >
          {/* TOP: Vision + Mission SIDE BY SIDE */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
              gap: "30px",
            }}
          >
            {/* Vision */}
            <HoverCard>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "12px",
                }}
              >
                <Eye size={24} color={theme.primary} />
                <h3 style={{ color: theme.primary, margin: 0 }}>
                  Our Vision
                </h3>
              </div>

              <p
                style={{
                  ...globalStyles.paragraph,
                  lineHeight: "1.8",
                  fontSize: "15.5px",
                }}
              >
                Our vision is to build a strong, healthy, and disciplined generation through professional training in Karate, Yoga, fitness, and proper nutrition. We aim to develop students with physical strength, mental focus, confidence, and strong character. By promoting self-defense skills, healthy lifestyle habits, and balanced nutrition, we strive to guide students toward overall well-being and personal growth, helping them become responsible individuals and successful athletes in the future.
              </p>
            </HoverCard>

            {/* Mission */}
            <HoverCard>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "12px",
                }}
              >
                <Target size={24} color={theme.primary} />
                <h3 style={{ color: theme.primary, margin: 0 }}>
                  Our Mission
                </h3>
              </div>

              <p
                style={{
                  ...globalStyles.paragraph,
                  lineHeight: "1.8",
                  fontSize: "15.5px",
                }}
              >
                Our mission is to provide high-quality training in Karate, Yoga, fitness, self-defense, and nutrition education that develops physical strength, mental discipline, and confidence in every student. At Gundadi Sports Academy, we aim to create a positive learning environment where students learn healthy habits, balanced diet practices, respect, and focus through structured training, professional guidance, and dedication to lifelong fitness and well-being.
              </p>
            </HoverCard>
          </div>

          {/* BELOW: Core Principles FULL WIDTH */}
          <HoverCard>
            <h3
              style={{
                color: theme.wellness,
                marginBottom: "20px",
                fontSize: "20px",
              }}
            >
              Core Principles
            </h3>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)",
                gap: "25px",
              }}
            >
              {[
                "Discipline First – We believe discipline is the foundation of success in life, training, and character building.",
                "Respect & Humility – Respect towards teachers, parents, and fellow students builds strong values and a positive mindset.",
                "Consistency Over Perfection – Regular practice is more important than being perfect. Small daily efforts create big results.",
                "Strength with Control – True strength is not just power — it is control over body, mind, and emotions.",
                "Health is Wealth – We promote physical fitness, mental wellness, and proper nutrition for a healthy life.",
                "Never Give Up Attitude – Failure is part of success. We teach students to stay strong and never quit.",
                "Self-Defense & Confidence – Students learn to protect themselves and build confidence in real-life situations.",
                "Mind-Body Balance – Through Karate and Yoga, we develop both physical strength and mental clarity.",
              ].map((item, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: "15px",
                    alignItems: "flex-start",
                    lineHeight: "1.8",
                    fontSize: "15.5px",
                  }}
                >
                  <span
                    style={{
                      color: theme.accent,
                      fontSize: "1.5rem",
                      marginTop: "2px",
                    }}
                  >
                    ✦
                  </span>

                  <span>{item}</span>
                </div>
              ))}
            </div>
          </HoverCard>
        </div>
      </FadeIn>
    </div>
  );
};

// --- CLASSES PAGE ---
const Classes = () => {
  const navigate = useNavigate();
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const classCategories = [
    {
      title: 'Karate Classes',
      icon: '🥋',
      color: theme.primary,
      image: karatez,
      classes: [
        { name: 'Kids Karate (5-12 years)' },
        { name: 'Teens Karate (13-17 years)' },
        { name: 'Adults Karate' },
      ]
    },
    {
      title: 'Yoga Classes',
      icon: '🧘',
      color: theme.wellness,
      image: yoga,
      classes: [
        { name: 'Morning Yoga kids' },
        { name: 'Yoga for Competition student' },
        { name: 'Women Yoga' },
        { name: 'Therapeutical Yoga' },
        { name: 'International Parents Yoga' },
      ]
    },
    {
      title: 'Weekend Special Training',
      icon: '⚔️',
      color: theme.accent,
      image: weapon,
      classes: [
        { name: 'Weapon Training', time: 'Advanced students • By schedule' },
        { name: 'Self Defense', time: '• By schedule' },
        { name: 'Cross-Fit & Weight Training', time: '• By schedule' },
      ]
    }
  ];

  const schedule = [
    { time: '5:00 AM - 6:00 AM', class: ' India Yoga Classes' },
    { time: '10:00 AM - 11:00 AM', class: '🧘‍♀️ Women’s Yoga Classes' },
    { time: '11:00 AM - 12:00 PM', class: '💆‍♀️ Therapeutical Yoga Classes' },

    { time: '6:00 PM -7:00 PM', class: '🌏 International Yoga ' },
    { time: '7:00 PM - 8:00 PM', class: '👧 Kids Yoga Classes' },
  ];

  return (
    <div style={globalStyles.pageWrapper}>
      <FadeIn>
        <h2 style={globalStyles.heading2}>Classes & Programs</h2>

        {/* Class Categories - Larger Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: windowWidth > 1200 ? 'repeat(3, 1fr)' :
            windowWidth > 768 ? 'repeat(2, 1fr)' :
              '1fr',
          gap: '30px',
          marginBottom: '50px',
        }}>
          {classCategories.map((category, idx) => (
            <HoverCard key={idx} style={{ padding: '30px' }}>
              {/* Larger Image Container */}
              <div style={{
                height: windowWidth > 768 ? '220px' : '200px',
                width: '100%',
                background: `url('${category.image}')`,
                backgroundSize: 'contain',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                backgroundColor: '#f5f5f5',
                borderRadius: '12px',
                marginBottom: '20px',
                transition: 'all 0.3s ease',
                boxShadow: 'inset 0 0 10px rgba(0,0,0,0.05)',
              }} />

              {/* Icon and Title */}
              <div style={{
                fontSize: '2.5rem',
                marginBottom: '15px',
                animation: 'bounce 2s infinite',
                textAlign: 'center',
              }}>{category.icon}</div>

              <h3 style={{
                color: category.color,
                marginBottom: '20px',
                fontSize: windowWidth > 768 ? '1.5rem' : '1.3rem',
                textAlign: 'center',
                fontWeight: 'bold',
              }}>{category.title}</h3>

              {/* Class List */}
              <div style={{ marginTop: '10px' }}>
                {category.classes.map((cls, i) => (
                  <div key={i} style={{
                    marginBottom: '15px',
                    padding: '12px',
                    background: '#f8f8f8',
                    borderRadius: '8px',
                    transition: 'all 0.3s ease',
                    border: '1px solid #eee',
                  }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateX(8px)';
                      e.currentTarget.style.background = '#fff';
                      e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
                      e.currentTarget.style.borderColor = category.color;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateX(0)';
                      e.currentTarget.style.background = '#f8f8f8';
                      e.currentTarget.style.boxShadow = 'none';
                      e.currentTarget.style.borderColor = '#eee';
                    }}
                  >
                    <div style={{
                      fontWeight: 'bold',
                      fontSize: windowWidth > 768 ? '1rem' : '0.95rem',
                      color: theme.secondary,
                      marginBottom: '5px',
                    }}>{cls.name}</div>
                    <div style={{
                      fontSize: windowWidth > 768 ? '0.9rem' : '0.85rem',
                      color: category.color,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px',
                    }}>
                      {cls.time}
                    </div>
                  </div>
                ))}
              </div>
            </HoverCard>
          ))}
        </div>

        {/* Full Schedule */}
        <div style={{
          background: theme.white,
          padding: windowWidth > 768 ? 'clamp(20px, 4vw, 30px)' : '20px',
          borderRadius: '15px',
          marginBottom: '30px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
        }}>
          <h3 style={{
            ...globalStyles.heading3,
            fontSize: windowWidth > 768 ? 'clamp(1.5rem, 3.5vw, 2rem)' : '1.3rem',
            textAlign: windowWidth <= 768 ? 'center' : 'left',
          }}>Weekly Class Schedule</h3>
          <p style={{
            color: theme.primary,
            fontWeight: 'bold',
            marginBottom: '20px',
            textAlign: windowWidth <= 768 ? 'center' : 'left',
            fontSize: windowWidth <= 768 ? '0.9rem' : '1rem',
          }}>Monday - Friday (Weekends Closed)</p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: windowWidth > 768 ? 'repeat(auto-fit, minmax(280px, 1fr))' : '1fr',
            gap: '15px'
          }}>
            {schedule.map((item, i) => (
              <div key={i} style={{
                padding: windowWidth > 768 ? '18px' : '15px',
                background: i % 2 === 0 ? '#f8f8f8' : '#ffffff',
                borderRadius: '10px',
                borderLeft: `5px solid ${i < 3 ? theme.primary : theme.wellness}`,
                transition: 'all 0.3s ease',
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
              }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.15)';
                  e.currentTarget.style.background = '#ffffff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.05)';
                  e.currentTarget.style.background = i % 2 === 0 ? '#f8f8f8' : '#ffffff';
                }}
              >
                <div style={{
                  fontWeight: 'bold',
                  color: theme.secondary,
                  fontSize: windowWidth > 768 ? '1rem' : '0.95rem',
                  marginBottom: '5px',
                }}>{item.time}</div>
                <div style={{
                  fontSize: windowWidth > 768 ? '0.95rem' : '0.9rem',
                  color: theme.lightText,
                }}>{item.class}</div>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
      {/* --- ANNOUNCEMENT SECTION (IMPROVED) --- */}
      <div style={{
        marginTop: '40px',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px'
      }}>

        {/* ---------- CARD 1: CLASS TIMINGS (IMPROVED) ---------- */}
        <div style={{
          background: 'linear-gradient(135deg, #ffffff 0%, #f8f8f8 100%)',
          borderRadius: '15px',
          padding: '25px',
          border: `1px solid ${theme.primary}20`,
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
        }}>
          <h4 style={{
            marginBottom: '15px',
            color: theme.primary,
            fontSize: '1.3rem',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}>
            <span style={{ fontSize: '1.8rem' }}>📢</span> More Class Timings Available
          </h4>

          <p style={{
            fontSize: '1rem',
            color: '#555',
            marginBottom: '20px',
            lineHeight: '1.6'
          }}>
            We have multiple batches and flexible timings for different groups.
            To know the complete schedule, please contact us or send a WhatsApp message.
          </p>

          {/* ACTION BUTTONS - IMPROVED */}
          <div style={{
            display: 'flex',
            gap: '15px',
            flexWrap: 'wrap'
          }}>

            {/* WhatsApp - FIXED with default message */}
            <a
              href="https://wa.me/918328306439?text=Hello%2C%20I%20would%20like%20to%20know%20the%20class%20timings%20and%20schedule%20details%20for%20Gundadi%20Sports%20Academy.%20Please%20share%20the%20complete%20batch%20timings."
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: '12px 25px',
                background: 'linear-gradient(135deg, #25D366, #128C7E)',
                color: '#fff',
                borderRadius: '50px',
                textDecoration: 'none',
                fontSize: '1rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                fontWeight: '600',
                boxShadow: '0 5px 15px rgba(37, 211, 102, 0.3)',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 10px 25px rgba(37, 211, 102, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 5px 15px rgba(37, 211, 102, 0.3)';
              }}
            >
              <FaWhatsapp /> WhatsApp for Timings
            </a>

            {/* Contact Button - IMPROVED with navigation */}
            <button
              onClick={() => navigate('/contact')}
              style={{
                padding: '12px 25px',
                background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`,
                color: '#fff',
                border: 'none',
                borderRadius: '50px',
                cursor: 'pointer',
                fontSize: '1rem',
                fontWeight: '600',
                boxShadow: `0 5px 15px ${theme.primary}40`,
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = `0 10px 25px ${theme.primary}80`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = `0 5px 15px ${theme.primary}40`;
              }}
            >
              Contact Us
            </button>

          </div>
        </div>


        {/* ---------- CARD 2: YOGA TRAINING ---------- */}
        <div style={{
          background: 'linear-gradient(135deg, #ffffff 0%, #f8f8f8 100%)',
          borderRadius: '15px',
          padding: '25px',
          border: `1px solid ${theme.wellness}20`,
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
        }}>
          <h4 style={{
            marginBottom: '15px',
            color: theme.wellness,
            fontSize: '1.3rem',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}>
            <span style={{ fontSize: '1.8rem' }}>🧘</span> Yoga Trainer Opportunity
          </h4>

          <p style={{
            fontSize: '1rem',
            color: '#555',
            lineHeight: '1.6'
          }}>
            Interested students can learn and become yoga trainers.
            Proper training and guidance will be provided step by step.
          </p>
        </div>

      </div>
    </div>
  );
};

// --- ADMISSION PAGE ---
const Admission = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    applicantType: 'student',
    name: '',
    phone: '',
    email: '',
    age: '',
    parentName: '',
    parentPhone: '',
    program: '',
    hasHealthIssue: 'no',
    healthIssueDetails: '',
    hasSurgery: 'no',
    surgeryDetails: '',
    message: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prepare message for WhatsApp
    const applicantTypeText = formData.applicantType === 'student' ? 'Student (Self)' : 'Parent (For Child)';
    const healthText = formData.hasHealthIssue === 'yes'
      ? `Health Issues: ${formData.healthIssueDetails}`
      : 'No health issues reported';
    const surgeryText = formData.hasSurgery === 'yes'
      ? `Surgery in last 6 months: ${formData.surgeryDetails}`
      : 'No surgery in last 6 months';

    let message = `*New Admission Enquiry*\n\n`;
    message += `*Applicant Type:* ${applicantTypeText}\n`;
    message += `*Name:* ${formData.name}\n`;
    message += `*Phone:* ${formData.phone}\n`;

    if (formData.applicantType === 'parent') {
      message += `*Child's Age:* ${formData.age}\n`;
      message += `*Parent Name:* ${formData.parentName}\n`;
      message += `*Parent Phone:* ${formData.parentPhone}\n`;
    } else {
      message += `*Age:* ${formData.age}\n`;
    }

    message += `*Email:* ${formData.email || 'Not provided'}\n`;
    message += `*Program:* ${formData.program}\n`;
    message += `*Health:* ${healthText}\n`;
    message += `*Surgery:* ${surgeryText}\n`;
    message += `*Message:* ${formData.message || 'No message'}`;

    // Encode for WhatsApp URL
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/918328306439?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div style={globalStyles.pageWrapper}>
      <FadeIn>
        <h2 style={globalStyles.heading2}>Admission & Registration</h2>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px' }}>
          {/* Form Section */}
          <div style={{ flex: '2 1 500px' }}>
            <HoverCard>
              <h3 style={globalStyles.heading3}>Student Registration Form</h3>
              <form onSubmit={handleSubmit}>
                {/* Applicant Type Selection */}
                <div style={{ marginBottom: '25px' }}>
                  <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>I am applying for *</label>
                  <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <input
                        type="radio"
                        name="applicantType"
                        value="student"
                        checked={formData.applicantType === 'student'}
                        onChange={(e) => setFormData({ ...formData, applicantType: e.target.value })}
                      />
                      Myself (Student)
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <input
                        type="radio"
                        name="applicantType"
                        value="parent"
                        checked={formData.applicantType === 'parent'}
                        onChange={(e) => setFormData({ ...formData, applicantType: e.target.value })}
                      />
                      My Child
                    </label>
                  </div>
                </div>

                {/* Basic Information */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                      {formData.applicantType === 'student' ? 'Full Name *' : "Student's Full Name *"}
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '5px' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                      {formData.applicantType === 'student' ? 'Your Phone *' : "Student's Phone (if available)"}
                    </label>
                    <input
                      type="tel"
                      required={formData.applicantType === 'student'}
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '5px' }}
                    />
                  </div>
                </div>

                {/* Parent Information (only shown for parent/child) */}
                {formData.applicantType === 'parent' && (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px', marginTop: '15px' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Parent Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.parentName}
                        onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                        style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '5px' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Parent Phone *</label>
                      <input
                        type="tel"
                        required
                        value={formData.parentPhone}
                        onChange={(e) => setFormData({ ...formData, parentPhone: e.target.value })}
                        style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '5px' }}
                      />
                    </div>
                  </div>
                )}

                {/* Email and Age */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px', marginTop: '15px' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Email</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '5px' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                      {formData.applicantType === 'student' ? 'Age *' : "Student's Age *"}
                    </label>
                    <input
                      type="number"
                      required
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                      style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '5px' }}
                    />
                  </div>
                </div>

                {/* Program Selection */}
                <div style={{ marginTop: '15px' }}>
                  <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Select Program *</label>
                  <select
                    required
                    value={formData.program}
                    onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                    style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '5px' }}
                  >
                    <option value="">Choose a program</option>
                    <option value="karate-kids">Karate - Kids (5-12 years)</option>
                    <option value="karate-teens">Karate - Teens (13-17 years)</option>
                    <option value="karate-adults">Karate - Adults</option>
                    <option value="yoga-morning">Yoga - Morning Batch</option>
                    <option value="yoga-kids">Yoga - Kids Batch</option>
                    <option value="weapon">Weapon Training</option>
                  </select>
                </div>

                {/* Health Issues Section */}
                <div style={{ marginTop: '20px', padding: '15px', background: '#f8f8f8', borderRadius: '5px' }}>
                  <h4 style={{ marginBottom: '15px', color: theme.primary }}>Medical Information</h4>

                  {/* Any health issues? */}
                  <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>Do you have any existing health issues? *</label>
                    <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <input
                          type="radio"
                          name="hasHealthIssue"
                          value="no"
                          checked={formData.hasHealthIssue === 'no'}
                          onChange={(e) => setFormData({ ...formData, hasHealthIssue: e.target.value, healthIssueDetails: '' })}
                        />
                        No
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <input
                          type="radio"
                          name="hasHealthIssue"
                          value="yes"
                          checked={formData.hasHealthIssue === 'yes'}
                          onChange={(e) => setFormData({ ...formData, hasHealthIssue: e.target.value })}
                        />
                        Yes
                      </label>
                    </div>
                  </div>

                  {formData.hasHealthIssue === 'yes' && (
                    <div style={{ marginBottom: '15px' }}>
                      <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Please describe your health issues *</label>
                      <textarea
                        required
                        rows="3"
                        value={formData.healthIssueDetails}
                        onChange={(e) => setFormData({ ...formData, healthIssueDetails: e.target.value })}
                        style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '5px' }}
                        placeholder="e.g., Asthma, Diabetes, Heart condition, etc."
                      ></textarea>
                    </div>
                  )}

                  {/* Surgery in last 6 months */}
                  <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>Have you undergone any surgery in the last 6 months? *</label>
                    <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <input
                          type="radio"
                          name="hasSurgery"
                          value="no"
                          checked={formData.hasSurgery === 'no'}
                          onChange={(e) => setFormData({ ...formData, hasSurgery: e.target.value, surgeryDetails: '' })}
                        />
                        No
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <input
                          type="radio"
                          name="hasSurgery"
                          value="yes"
                          checked={formData.hasSurgery === 'yes'}
                          onChange={(e) => setFormData({ ...formData, hasSurgery: e.target.value })}
                        />
                        Yes
                      </label>
                    </div>
                  </div>

                  {formData.hasSurgery === 'yes' && (
                    <div style={{ marginBottom: '15px' }}>
                      <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Please provide surgery details *</label>
                      <textarea
                        required
                        rows="2"
                        value={formData.surgeryDetails}
                        onChange={(e) => setFormData({ ...formData, surgeryDetails: e.target.value })}
                        style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '5px' }}
                        placeholder="Type of surgery and date"
                      ></textarea>
                    </div>
                  )}
                </div>

                {/* Message */}
                <div style={{ marginTop: '15px' }}>
                  <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Additional Message / Enquiry</label>
                  <textarea
                    rows="4"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '5px' }}
                    placeholder="Any specific questions or remarks..."
                  ></textarea>
                </div>

                <button type="submit" style={{ ...globalStyles.button, width: '100%', marginTop: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                  <FaWhatsapp /> Submit via WhatsApp
                </button>
              </form>
            </HoverCard>
          </div>

          {/* Guidelines Section */}
          <div style={{ flex: '1 1 300px' }}>
            <HoverCard>
              <h3 style={{ color: theme.primary }}>Important Guidelines</h3>
              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ color: theme.secondary }}>Fees Guidelines</h4>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  <li style={{ marginBottom: '10px' }}>✓ Monthly fees due by 1st of every month</li>
                  <li style={{ marginBottom: '10px' }}>✓ Fees once paid are non-refundable</li>
                  <li style={{ marginBottom: '10px' }}>✓ Payment via cash / UPI / bank transfer</li>
                </ul>
              </div>

              <div>
                <h4 style={{ color: theme.secondary }}>General Rules</h4>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  <li style={{ marginBottom: '10px' }}>✓ Proper uniform required</li>
                  <li style={{ marginBottom: '10px' }}>✓ Arrive 10 minutes before class</li>
                  <li style={{ marginBottom: '10px' }}>✓ Regular attendance recommended</li>
                </ul>
              </div>
            </HoverCard>
          </div>
        </div>

        {/* Enquiry Options */}
        <div style={{ marginTop: '30px', display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="tel:8328306439" style={{ ...globalStyles.button, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
            📞 Call Now
          </a>
          <a
            href="https://wa.me/918328306439"
            target="_blank"
            rel="noopener noreferrer"
            style={{ ...globalStyles.whatsappButton, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <FaWhatsapp /> WhatsApp Enquiry
          </a>
          <button
            onClick={() => navigate('/contact')}
            style={{ ...globalStyles.buttonOutline, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
          >
            📧 Contact Page
          </button>
        </div>
      </FadeIn>
    </div>
  );
};

// Gallery component
const HorizontalGallery = ({ images, title, category }) => {
  const scrollRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // Auto scroll (desktop only)
  useEffect(() => {
    let interval;
    const isMobile = window.innerWidth <= 768;

    if (!isMobile && !isHovered) {
      interval = setInterval(() => {
        if (scrollRef.current) {
          const maxScroll =
            scrollRef.current.scrollWidth - scrollRef.current.clientWidth;

          if (scrollRef.current.scrollLeft >= maxScroll) {
            scrollRef.current.scrollTo({ left: 0, behavior: "smooth" });
          } else {
            scrollRef.current.scrollBy({ left: 2, behavior: "smooth" });
          }
        }
      }, 50);
    }

    return () => clearInterval(interval);
  }, [isHovered]);

  // Scroll functions
  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      const currentScroll = scrollRef.current.scrollLeft;

      if (direction === 'left') {
        scrollRef.current.scrollTo({
          left: Math.max(0, currentScroll - scrollAmount),
          behavior: 'smooth'
        });
      } else {
        const maxScroll = scrollRef.current.scrollWidth - scrollRef.current.clientWidth;
        scrollRef.current.scrollTo({
          left: Math.min(maxScroll, currentScroll + scrollAmount),
          behavior: 'smooth'
        });
      }
    }
  };

  // Category styles
  const getCategoryStyles = () => {
    switch (category) {
      case "Karate Training":
        return {
          primary: "#b11226",
          light: "rgba(177, 18, 38, 0.1)",
          gradient:
            "linear-gradient(135deg, rgba(177,18,38,0.2), rgba(177,18,38,0.05))",
          icon: "🥋",
        };
      case "Yoga Practice":
        return {
          primary: "#1f7a4c",
          light: "rgba(31, 122, 76, 0.1)",
          gradient:
            "linear-gradient(135deg, rgba(31,122,76,0.2), rgba(31,122,76,0.05))",
          icon: "🧘",
        };
      case "therapeutical-yoga":
        return {
          primary: "#1f7a4c",
          light: "rgba(31, 122, 76, 0.1)",
          gradient:
            "linear-gradient(135deg, rgba(31,122,76,0.2), rgba(31,122,76,0.05))",
          icon: "💆‍♀️",
        };
      default:
        return {
          primary: "#333",
          light: "rgba(0,0,0,0.1)",
          gradient: "linear-gradient(135deg, #eee, #ddd)",
          icon: "📸",
        };
    }
  };

  const styles = getCategoryStyles();

  // Ultra subtle arrows - just the symbols
  const arrowColor = "rgba(0, 0, 0, 0.15)"; // Very light
  const arrowHoverColor = "rgba(0, 0, 0, 0.3)"; // Slightly darker on hover

  return (
    <div style={{ marginBottom: "50px", position: "relative" }}>
      {/* Title */}
      <h3
        style={{
          color: styles.primary,
          marginBottom: "20px",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          fontSize: "1.5rem",
        }}
      >
        <span>{styles.icon}</span> {title}
      </h3>

      {/* Gallery Container with Arrows */}
      <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
        {/* Left Arrow - Tiny and Minimal */}
        <button
          onClick={() => scroll('left')}
          style={{
            position: "absolute",
            left: "-10px",
            zIndex: 10,
            background: arrowColor,
            color: "#333",
            border: "none",
            borderRadius: "50%",
            width: "28px", // Very small
            height: "28px", // Very small
            fontSize: "18px", // Small symbol
            fontWeight: "bold",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "none", // No shadow
            transition: "all 0.2s ease",
            lineHeight: "1",
            padding: "0",
            backdropFilter: "blur(1px)",
            opacity: 0.5, // Very transparent
          }}
          onMouseEnter={(e) => {
            e.target.style.background = arrowHoverColor;
            e.target.style.color = "#000";
            e.target.style.opacity = 0.8;
            e.target.style.transform = "scale(1.1)";
          }}
          onMouseLeave={(e) => {
            e.target.style.background = arrowColor;
            e.target.style.color = "#333";
            e.target.style.opacity = 0.5;
            e.target.style.transform = "scale(1)";
          }}
        >
          ‹
        </button>

        {/* Gallery */}
        <div
          ref={scrollRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={{
            display: "flex",
            gap: "20px",
            overflowX: "auto",
            overflowY: "hidden",
            padding: "20px 10px",
            background: styles.gradient,
            borderRadius: "15px",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            width: "100%",
            WebkitOverflowScrolling: "touch",
          }}
          className="hide-scrollbar"
        >
          {images.map((img, index) => (
            <div
              key={index}
              onClick={() => setSelectedImage(img)}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{
                flex: "0 0 auto",
                height: "280px",
                width: "auto",
                borderRadius: "12px",
                overflow: "hidden",
                cursor: "pointer",
                transform: hoveredIndex === index ? "scale(1.05)" : "scale(1)",
                transition: "all 0.3s ease",
                boxShadow: hoveredIndex === index
                  ? `0 15px 35px rgba(0,0,0,0.3)`
                  : "0 8px 20px rgba(0,0,0,0.15)",
              }}
            >
              <img
                src={img}
                alt={`${title} ${index + 1}`}
                style={{
                  height: "100%",
                  width: "auto",
                  maxWidth: "400px",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </div>
          ))}
        </div>

        {/* Right Arrow - Tiny and Minimal */}
        <button
          onClick={() => scroll('right')}
          style={{
            position: "absolute",
            right: "-10px",
            zIndex: 10,
            background: arrowColor,
            color: "#333",
            border: "none",
            borderRadius: "50%",
            width: "28px", // Very small
            height: "28px", // Very small
            fontSize: "18px", // Small symbol
            fontWeight: "bold",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "none", // No shadow
            transition: "all 0.2s ease",
            lineHeight: "1",
            padding: "0",
            backdropFilter: "blur(1px)",
            opacity: 0.5, // Very transparent
          }}
          onMouseEnter={(e) => {
            e.target.style.background = arrowHoverColor;
            e.target.style.color = "#000";
            e.target.style.opacity = 0.8;
            e.target.style.transform = "scale(1.1)";
          }}
          onMouseLeave={(e) => {
            e.target.style.background = arrowColor;
            e.target.style.color = "#333";
            e.target.style.opacity = 0.5;
            e.target.style.transform = "scale(1)";
          }}
        >
          ›
        </button>
      </div>

      {/* Popup */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0, 0, 0, 0.7)",
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "relative",
              background: "#1e1e1e",
              borderRadius: "12px",
              padding: "10px",
              maxWidth: "90%",
              maxHeight: "90%",
              width: "auto",
              boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
            }}
          >
            <img
              src={selectedImage}
              alt="Preview"
              style={{
                maxWidth: "100%",
                maxHeight: "70vh",
                width: "auto",
                height: "auto",
                objectFit: "contain",
                borderRadius: "8px",
                display: "block",
              }}
            />

            {/* Close button */}
            <button
              onClick={() => setSelectedImage(null)}
              style={{
                position: "absolute",
                top: "-12px",
                right: "-12px",
                background: theme.primary,
                color: "#fff",
                border: "none",
                borderRadius: "50%",
                width: "30px",
                height: "30px",
                fontSize: "18px",
                fontWeight: "bold",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.target.style.background = theme.accent;
                e.target.style.transform = "scale(1.1)";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = theme.primary;
                e.target.style.transform = "scale(1)";
              }}
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Hide scrollbar styles */}
      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

const Gallery = () => {
  const karateImages = [
    karate1, karate18, karate15, karate12, karate4, karate, karate6,
    karate8, karate9, karate10, karate16, karate13, karaten1, karaten2, karaten3
  ];

  const yogaImages = [
    yoga2, yoga, yoga17, yoga18, yoga3, yoga4, yoga5, yoga6, yoga7, yoga8, yoga9, yoga12, yoga16,
    yoga18, yoga19, yoga13, yoga22, yoga23, yoga24, yoga25, yoga26, yoga27, yoga28, yogan1, yogan2, yogan3,
    yogan4, yogan5, yogan6, yogan7, yogan8, yogan9, yogan10, yogan11
  ];

  const Therapeutical = [
    th1, th2, th3, th4, th5, th6, th7
  ];

  return (
    <div style={globalStyles.pageWrapper}>
      <FadeIn>
        <div style={{ textAlign: 'center', width: '100%' }}>
          <h2 style={globalStyles.heading2}>Gallery</h2>
        </div>

        {karateImages.length > 0 && (
          <HorizontalGallery
            images={karateImages}
            title="Karate Training"
            category="Karate Training"
          />
        )}

        {yogaImages.length > 0 && (
          <HorizontalGallery
            images={yogaImages}
            title="Yoga Practice"
            category="Yoga Practice"
          />
        )}

        <HorizontalGallery
          images={Therapeutical}
          title="Therapeutical Yoga"
          category="therapeutical-yoga"
        />
      </FadeIn>
    </div>
  );
};

const Achievements = () => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const karateAchievements = [
    { type: '🥇', title: '1st Place - State Karate Championship', year: '2024', image: karateAch1 },
    { type: '🥇', title: 'Gold Medal - National Karate Tournament', year: '2024', image: karateAch2 },
    { type: '🥈', title: '2nd place in Kumite and Kata', year: '2024', image: karateAch3 },
    { type: '🥉', title: '3rd place - District Level Competition', year: '2023', image: karateAch4 },
    { type: '🏆', title: 'Championship Trophy - Inter-School Karate', year: '2024', image: karateAch5 },
    { type: '🥋', title: 'Black Belt 1st Dan Certification', year: '2024', image: karateAch6 },
    { type: '🎯', title: 'Best Performer Award - Karate Camp', year: '2023', image: karateAch7 },
    { type: '⭐', title: 'Outstanding Achievement in Karate', year: '2024', image: karateAch8 },
    { type: '🏅', title: 'Silver Medal - Zonal Karate Championship', year: '2023', image: karateAch9 },
    { type: '🥋', title: 'Brown Belt Excellence Award', year: '2023', image: karateAch10 },
  ];

  const yogaAchievements = [
    { type: '🎓', title: 'CISCE2024', year: '2024', image: CISCE2024 },
    { type: '🎓', title: 'CISCE2025', year: '2025', image: CISCE2025 },
    { type: '🧘', title: '1st Place - State Yoga Championship', year: '2024', image: yogaAch1 },
    { type: '🧘', title: 'Gold Medal - National Yoga Competition', year: '2024', image: yogaAch2 },
    { type: '🧘', title: '2nd Place - District Yoga Asanas', year: '2024', image: yogaAch3 },
    { type: '🧘', title: '3rd Place - Inter-School Yoga', year: '2023', image: yogaAch4 },
    { type: '🧘', title: 'Best Performer - Yoga Camp', year: '2024', image: yogaAch5 },
    { type: '🧘', title: 'Advanced Yoga Certification', year: '2024', image: yogaAch6 },
    { type: '🧘', title: 'Yoga Excellence Award', year: '2023', image: yogaAch7 },
    { type: '🧘', title: 'State Level Yoga Competition', year: '2024', image: yogaAch8 },
    { type: '🧘', title: 'National Yoga Championship', year: '2024', image: yogaAch9 },
    { type: '🧘', title: 'Yoga Instructor Certification', year: '2023', image: yogaAch10 },
    { type: '🧘', title: '1st Place - Yoga Championship', year: '2024', image: yogaAch11 },
    { type: '🧘', title: 'Silver Medal - Yoga Asanas', year: '2024', image: yogaAch12 },
    { type: '🧘', title: 'Bronze Medal - Yoga Competition', year: '2023', image: yogaAch13 },
    { type: '🧘', title: 'Yoga Achievement Award', year: '2024', image: yogaAch14 },
    { type: '🧘', title: 'Best Yoga Performer', year: '2024', image: yogaAch15 },
    { type: '🧘', title: 'Yoga Master Certification', year: '2023', image: yogaAch16 },
    { type: '🧘', title: 'Outstanding Yoga Achievement', year: '2024', image: yogaAch17 },
  ];

  // Category styles for achievements
  const getCategoryStyles = (category) => {
    switch (category) {
      case "karate":
        return {
          primary: "#b11226",
          light: "rgba(177, 18, 38, 0.1)",
          gradient: "linear-gradient(135deg, rgba(177,18,38,0.2), rgba(177,18,38,0.05))",
        };
      case "yoga":
        return {
          primary: "#1f7a4c",
          light: "rgba(31, 122, 76, 0.1)",
          gradient: "linear-gradient(135deg, rgba(31,122,76,0.2), rgba(31,122,76,0.05))",
        };
      default:
        return {
          primary: "#333",
          light: "rgba(0,0,0,0.1)",
          gradient: "linear-gradient(135deg, #eee, #ddd)",
        };
    }
  };

  // Gallery scroll component for achievements
  const AchievementGallery = ({ items, title, icon, category }) => {
    const scrollRef = useRef(null);
    const [selectedImage, setSelectedImage] = useState(null);
    const [hoveredIndex, setHoveredIndex] = useState(null);
    const [isHovered, setIsHovered] = useState(false);

    const styles = getCategoryStyles(category);

    // Auto scroll (desktop only)
    useEffect(() => {
      let interval;
      const isMobile = window.innerWidth <= 768;

      if (!isMobile && !isHovered) {
        interval = setInterval(() => {
          if (scrollRef.current) {
            const maxScroll =
              scrollRef.current.scrollWidth - scrollRef.current.clientWidth;

            if (scrollRef.current.scrollLeft >= maxScroll) {
              scrollRef.current.scrollTo({ left: 0, behavior: "smooth" });
            } else {
              scrollRef.current.scrollBy({ left: 2, behavior: "smooth" });
            }
          }
        }, 50);
      }

      return () => clearInterval(interval);
    }, [isHovered]);

    // Scroll functions
    const scroll = (direction) => {
      if (scrollRef.current) {
        const scrollAmount = 400;
        const currentScroll = scrollRef.current.scrollLeft;

        if (direction === 'left') {
          scrollRef.current.scrollTo({
            left: Math.max(0, currentScroll - scrollAmount),
            behavior: 'smooth'
          });
        } else {
          const maxScroll = scrollRef.current.scrollWidth - scrollRef.current.clientWidth;
          scrollRef.current.scrollTo({
            left: Math.min(maxScroll, currentScroll + scrollAmount),
            behavior: 'smooth'
          });
        }
      }
    };

    // Ultra subtle arrows - just the symbols
    const arrowColor = "rgba(0, 0, 0, 0.15)";
    const arrowHoverColor = "rgba(0, 0, 0, 0.3)";

    return (
      <div style={{ marginBottom: '50px' }}>
        {/* Title */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '15px',
          marginBottom: '25px',
        }}>
          <h3 style={{
            ...globalStyles.heading3,
            color: styles.primary,
            borderBottom: `3px solid ${theme.accent}`,
            paddingBottom: '10px',
            margin: 0,
          }}>
            {icon} {title}
          </h3>
        </div>

        {/* Gallery Container with Tiny Minimal Arrows */}
        <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
          {/* Left Arrow - Tiny and Minimal */}
          <button
            onClick={() => scroll('left')}
            style={{
              position: "absolute",
              left: "-10px",
              zIndex: 10,
              background: arrowColor,
              color: "#333",
              border: "none",
              borderRadius: "50%",
              width: "28px",
              height: "28px",
              fontSize: "18px",
              fontWeight: "bold",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "none",
              transition: "all 0.2s ease",
              lineHeight: "1",
              padding: "0",
              backdropFilter: "blur(1px)",
              opacity: 0.5,
            }}
            onMouseEnter={(e) => {
              e.target.style.background = arrowHoverColor;
              e.target.style.color = "#000";
              e.target.style.opacity = 0.8;
              e.target.style.transform = "scale(1.1)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = arrowColor;
              e.target.style.color = "#333";
              e.target.style.opacity = 0.5;
              e.target.style.transform = "scale(1)";
            }}
          >
            ‹
          </button>

          {/* Gallery with background box */}
          <div
            ref={scrollRef}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
              display: "flex",
              gap: "20px",
              overflowX: "auto",
              overflowY: "hidden",
              padding: "20px 10px",
              background: styles.gradient,
              borderRadius: "15px",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              width: "100%",
              WebkitOverflowScrolling: "touch",
            }}
            className="hide-scrollbar"
          >
            {items.map((item, index) => (
              <div
                key={index}
                onClick={() => setSelectedImage(item.image)}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{
                  flex: "0 0 auto",
                  width: windowWidth > 1200 ? '320px' :
                    windowWidth > 768 ? '280px' : '250px',
                  height: windowWidth > 768 ? '280px' : '250px',
                  borderRadius: "12px",
                  overflow: "hidden",
                  cursor: "pointer",
                  transform: hoveredIndex === index ? "scale(1.05)" : "scale(1)",
                  transition: "all 0.3s ease",
                  boxShadow: hoveredIndex === index
                    ? `0 15px 35px ${styles.primary}80`
                    : "0 8px 20px rgba(0,0,0,0.15)",
                  backgroundColor: '#f5f5f5',
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                    display: "block",
                    background: '#f5f5f5',
                  }}
                />
              </div>
            ))}
          </div>

          {/* Right Arrow - Tiny and Minimal */}
          <button
            onClick={() => scroll('right')}
            style={{
              position: "absolute",
              right: "-10px",
              zIndex: 10,
              background: arrowColor,
              color: "#333",
              border: "none",
              borderRadius: "50%",
              width: "28px",
              height: "28px",
              fontSize: "18px",
              fontWeight: "bold",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "none",
              transition: "all 0.2s ease",
              lineHeight: "1",
              padding: "0",
              backdropFilter: "blur(1px)",
              opacity: 0.5,
            }}
            onMouseEnter={(e) => {
              e.target.style.background = arrowHoverColor;
              e.target.style.color = "#000";
              e.target.style.opacity = 0.8;
              e.target.style.transform = "scale(1.1)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = arrowColor;
              e.target.style.color = "#333";
              e.target.style.opacity = 0.5;
              e.target.style.transform = "scale(1)";
            }}
          >
            ›
          </button>
        </div>

        {/* Popup */}
        {selectedImage && (
          <div
            onClick={() => setSelectedImage(null)}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              background: "rgba(0, 0, 0, 0.7)",
              zIndex: 9999,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                position: "relative",
                background: "#1e1e1e",
                borderRadius: "12px",
                padding: "10px",
                maxWidth: "90%",
                maxHeight: "90%",
                width: "auto",
                boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
              }}
            >
              <img
                src={selectedImage}
                alt="Preview"
                style={{
                  maxWidth: "100%",
                  maxHeight: "70vh",
                  width: "auto",
                  height: "auto",
                  objectFit: "contain",
                  borderRadius: "8px",
                  display: "block",
                }}
              />

              {/* Close button */}
              <button
                onClick={() => setSelectedImage(null)}
                style={{
                  position: "absolute",
                  top: "-12px",
                  right: "-12px",
                  background: theme.primary,
                  color: "#fff",
                  border: "none",
                  borderRadius: "50%",
                  width: "30px",
                  height: "30px",
                  fontSize: "18px",
                  fontWeight: "bold",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = theme.accent;
                  e.target.style.transform = "scale(1.1)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = theme.primary;
                  e.target.style.transform = "scale(1)";
                }}
              >
                ✕
              </button>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div style={globalStyles.pageWrapper}>
      <FadeIn>
        <h2 style={globalStyles.heading2}>Achievements & Honors</h2>

        {/* Karate Section */}
        <AchievementGallery
          items={karateAchievements}
          title="Karate Achievements"
          icon="🥋"
          category="karate"
        />

        {/* Yoga Section */}
        <AchievementGallery
          items={yogaAchievements}
          title="Yoga Achievements"
          icon="🧘"
          category="yoga"
        />
      </FadeIn>

      {/* Hide scrollbar styles */}
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};
// --- CONTACT PAGE ---
const Contact = () => {
  const [logoError, setLogoError] = useState(false);

  return (
    <div style={globalStyles.pageWrapper}>
      <FadeIn>
        <h2 style={globalStyles.heading2}>Contact Us</h2>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px' }}>

          {/* Contact Info */}
          <div style={{ flex: '1 1 400px' }}>
            <HoverCard>

              {/* Logo + Title Row */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '15px',
                  marginBottom: '20px'
                }}
              >
                {!logoError && (
                  <img
                    src={logo}
                    alt="Gundadi Sports Academy Logo"
                    style={{
                      width: '80px',
                      height: '80px',
                      objectFit: 'contain',
                      transition: 'transform 0.3s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                    onError={() => setLogoError(true)}
                  />
                )}

                <h3 style={{ ...globalStyles.heading3, margin: 0 }}>
                  Get in Touch
                </h3>
              </div>

              {/* Phone */}
              <div style={{ marginBottom: '25px' }}>
                <h4 style={{ color: theme.primary }}>📞 Phone</h4>
                <a
                  href="tel:8328306439"
                  style={{
                    textDecoration: 'none',
                    color: theme.text,
                    fontSize: '1.1rem'
                  }}
                >
                  8328306439
                </a>
              </div>

              {/* Email */}
              <div style={{ marginBottom: '25px' }}>
                <h4 style={{ color: theme.primary }}>📧 Email</h4>
                <a
                  href="mailto:gundadisportsacademy@gmail.com"
                  style={{ textDecoration: 'none', color: theme.text }}
                >
                  gundadisportsacademy@gmail.com
                </a>
              </div>

              {/* Address */}
              <div style={{ marginBottom: '25px' }}>
                <h4 style={{ color: theme.primary }}>📍 Address</h4>
                <p style={globalStyles.paragraph}>
                  Gundadi Sports Academy<br />
                  Shanthinagar, North Lallaguda<br />
                  Secunderabad, Hyderabad - 500017<br />
                  Telangana, India
                </p>
              </div>

            </HoverCard>
          </div>

          {/* Map Embed */}
          <div style={{ flex: '1 1 400px' }}>
            <HoverCard
              style={{
                height: '450px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#f0f0f0',
                padding: '20px'
              }}
            >
              <div style={{ textAlign: 'center', width: '100%' }}>
                <h4 style={{ marginBottom: '15px' }}>Our Location</h4>

                <p style={globalStyles.paragraph}>
                  Shanthinagar, North Lallaguda, Secunderabad - 500017
                </p>

                <iframe
                  title="Gundadi Sports Academy Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15225.638915665943!2d78.491684!3d17.439929!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9b1c9a1b1b1b%3A0x1b1b1b1b1b1b1b1b!2sShanthinagar%2C%20North%20Lallaguda%2C%20Secunderabad%2C%20Telangana%20500017!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  style={{
                    width: '100%',
                    height: '300px',
                    border: '0',
                    borderRadius: '10px'
                  }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />

                <div style={{ marginTop: '15px' }}>
                  <a
                    href="https://maps.app.goo.gl/UCRsWxPZAsTA9DU18?g_st=aw"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      ...globalStyles.buttonOutline,
                      textDecoration: 'none',
                      display: 'inline-block'
                    }}
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </HoverCard>
          </div>

        </div>
      </FadeIn>
    </div>
  );
};

// --- FAQ PAGE ---
const FAQ = () => {
  const navigate = useNavigate();
  const faqs = [
    { q: 'Why should my child learn Karate?', a: 'Karate helps children develop self-defense skills, discipline, confidence, focus, and physical fitness, which are important for their overall development.' },
    { q: 'How does Karate help in studies?', a: 'Karate improves concentration, memory, and mental discipline, which helps children focus better on their studies.' },
    { q: 'Is Karate safe for kids?', a: 'Yes. Karate training is conducted under professional supervision, with proper warm-up, safety techniques, and controlled practice.' },
    { q: 'What age can children start?', a: 'Children can start Karate training from 5 years and above, depending on their physical and mental readiness.' },
    { q: 'Will Karate make my child aggressive?', a: 'No. Karate teaches self-control, respect, patience, and discipline, which reduces aggressive behavior.' },
    { q: 'Benefits of Yoga for children?', a: 'Yoga helps children develop flexibility, balance, stress control, better breathing, and calm mind.' },
    { q: 'How often should children attend?', a: 'For best results, students should attend 3–5 classes per week depending on the program.' },
    { q: 'Do you conduct belt grading?', a: 'Yes. Karate students progress through belt examinations, which test their skills and discipline.' },
    { q: 'Do you teach weapon training?', a: 'Yes. Advanced students learn Karasamu, Nunchaku, and sword basics.' },
    { q: 'How to enroll?', a: 'Parents can enroll through online registration, WhatsApp enquiry, or direct visit to the academy.' },
    { q: 'What uniform is required?', a: 'Students wear Karate uniform (Gi) along with the belt representing their training level.' },
    { q: 'Do you provide self-defense for girls?', a: 'Yes. Self-defense training is an important part of Karate training and helps girls build confidence and safety awareness.' },
    { q: 'How does physical training help children?', a: 'Regular physical training helps reduce problems caused by mobile phone addiction, TV watching, and lack of physical activity.' },
    { q: 'Can beginners join anytime?', a: 'Yes. Beginners can join anytime and start with basic training classes.' },
    { q: 'Do you guide about fitness and nutrition?', a: 'Yes. We provide guidance on healthy diet, physical fitness, and healthy lifestyle habits.' },
    { q: 'How does Karate improve confidence?', a: 'Karate builds confidence through practice, discipline, achievements, and belt promotions.' },
    { q: 'Will my child become physically stronger?', a: 'Yes. Regular training improves strength, stamina, flexibility, and coordination.' },
    { q: 'Do parents receive progress updates?', a: 'Yes. Parents are informed about belt exams, competitions, and student achievements.' },
    { q: 'What makes Gundadi Sports Academy different?', a: 'Our academy focuses on complete development, combining martial arts, yoga, fitness training, discipline and character development.' },
    { q: 'How can parents enroll?', a: 'Parents can enroll through online registration form, WhatsApp enquiry, or direct visit to the academy.' },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div style={globalStyles.pageWrapper}>
      <FadeIn>
        <h2 style={globalStyles.heading2}>Frequently Asked Questions</h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {faqs.map((faq, index) => (
            <div key={index} style={{ background: theme.white, borderRadius: '8px', overflow: 'hidden' }}>
              <div
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                style={{
                  padding: '15px 20px',
                  cursor: 'pointer',
                  background: openIndex === index ? theme.primary : 'transparent',
                  color: openIndex === index ? theme.white : theme.text,
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontWeight: '600'
                }}
              >
                <span>Q: {faq.q}</span>
                <span style={{ fontSize: '1.5rem' }}>{openIndex === index ? '−' : '+'}</span>
              </div>
              {openIndex === index && (
                <div style={{ padding: '20px', background: '#f8f8f8' }}>
                  <p style={{ margin: 0 }}>A: {faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact Button at bottom */}
        <div style={{ marginTop: '40px', textAlign: 'center' }}>
          <button
            onClick={() => navigate('/contact')}
            style={{
              ...globalStyles.button,
              padding: '15px 40px',
              fontSize: '1.1rem',
            }}
          >
            Still have questions? Contact Us
          </button>
        </div>
      </FadeIn>
    </div>
  );
};

// ScrollToTop component to handle scroll on page change
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

// --- MAIN APP COMPONENT ---
const KarateApp = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [logoError, setLogoError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [showUgadiPopup, setShowUgadiPopup] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Check if today is March 19, 2026 and show popup on every load
  useEffect(() => {
    const today = new Date();
    const isMarch19 = today.getMonth() === 2 && today.getDate() === 19 && today.getFullYear() === 2026;

    // Show popup on every page load/refresh if it's March 19
    if (isMarch19) {
      setShowUgadiPopup(true);
    }
  }, []);

  const handleCloseUgadiPopup = () => {
    setShowUgadiPopup(false);
  };

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navItems = [
    { id: '/', label: 'Home' },
    { id: '/about', label: 'About Us' },
    { id: '/classes', label: 'Classes' },
    { id: '/admission', label: 'Admission' },
    { id: '/gallery', label: 'Gallery' },
    { id: '/achievements', label: 'Achievements' },
    { id: '/contact', label: 'Contact' },
    { id: '/faq', label: 'FAQ' },
  ];

  const handleNavigate = (path) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  const isDesktop = windowWidth > 1000;

  return (
    <div style={globalStyles.container}>
      {/* Ugadi Popup */}
      {showUgadiPopup && <UgadiPopup onClose={handleCloseUgadiPopup} />}

      {/* Floating WhatsApp Button */}
      <FloatingWhatsApp />

      {/* ScrollToTop */}
      <ScrollToTop />

      {/* Header */}
      <header style={{
        backgroundColor: theme.secondary,
        padding: '5px 10px',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        boxShadow: '0 4px 15px rgba(0,0,0,0.3)'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          {/* Logo on left side with name */}
          <div
            onClick={() => handleNavigate('/')}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '15px',
              cursor: 'pointer',
              transform: isHovered ? 'scale(1.05)' : 'scale(1)',
              transition: 'transform 0.3s ease',
            }}
          >
            {!logoError && (
              <img
                src={logo}
                alt="Gundadi Sports Academy Logo"
                style={{
                  width: '100px',
                  height: '100px',
                  objectFit: 'contain',
                  borderRadius: '8px',
                  boxShadow: isHovered ? '0 0 20px rgba(177, 18, 38, 0.5)' : 'none',
                  transition: 'box-shadow 0.3s ease',
                }}
                onError={() => setLogoError(true)}
              />
            )}
            <div style={{
              color: theme.white,
              fontSize: 'clamp(1.2rem, 3vw, 1.8rem)',
              fontWeight: 'bold',
              lineHeight: '1.2',
              textShadow: isHovered ? '2px 2px 4px rgba(177, 18, 38, 0.5)' : 'none',
              transition: 'text-shadow 0.3s ease',
            }}>
              <span style={{
                display: 'inline-block',
                animation: isHovered ? 'pulse 1s infinite' : 'none',
              }}>
                GUNDADI
              </span>{' '}
              <span style={{
                color: theme.primary,
                display: 'inline-block',
                transform: isHovered ? 'rotate(2deg)' : 'rotate(0)',
                transition: 'transform 0.3s ease',
              }}>
                SPORTS
              </span>
              <div style={{
                fontSize: '0.8rem',
                color: '#aaa',
                fontWeight: 'normal',
                letterSpacing: isHovered ? '2px' : '1px',
                transition: 'letter-spacing 0.3s ease',
              }}>
                Academy
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          {isDesktop ? (
            <nav style={{
              display: 'flex',
              gap: '2px',
              flexWrap: 'nowrap',
              justifyContent: 'flex-end',
              overflowX: 'auto',
              msOverflowStyle: 'none',
              scrollbarWidth: 'none',
              WebkitOverflowScrolling: 'touch',
            }}>
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    color: location.pathname === item.id ? theme.primary : '#e0e0e0',
                    fontWeight: location.pathname === item.id ? 'bold' : 'normal',
                    padding: '8px 10px',
                    transition: 'all 0.3s ease',
                    borderRadius: '5px',
                    position: 'relative',
                    overflow: 'hidden',
                    whiteSpace: 'nowrap',
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.color = theme.primary;
                    e.target.style.background = 'rgba(255,255,255,0.1)';
                    e.target.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.color = location.pathname === item.id ? theme.primary : '#e0e0e0';
                    e.target.style.background = 'none';
                    e.target.style.transform = 'translateY(0)';
                  }}
                >
                  {item.label}
                  {location.pathname === item.id && (
                    <span style={{
                      position: 'absolute',
                      bottom: '0',
                      left: '0',
                      width: '100%',
                      height: '2px',
                      background: theme.primary,
                      animation: 'slideIn 0.3s ease',
                    }} />
                  )}
                </button>
              ))}
            </nav>
          ) : (
            <button
              onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: 'none',
                color: theme.white,
                width: '45px',
                height: '45px',
                borderRadius: '5px',
                fontSize: '1.5rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.target.style.background = theme.primary;
                e.target.style.transform = 'rotate(90deg)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'rgba(255,255,255,0.1)';
                e.target.style.transform = 'rotate(0)';
              }}
            >
              {isMobileMenuOpen ? '✕' : '☰'}
            </button>
          )}
        </div>

        {/* Mobile Dropdown Menu */}
        {!isDesktop && isMobileMenuOpen && (
          <div style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            backgroundColor: theme.secondary,
            padding: '20px',
            boxShadow: '0 10px 20px rgba(0,0,0,0.5)',
            display: 'flex',
            flexDirection: 'column',
            gap: '5px',
            maxHeight: '80vh',
            overflowY: 'auto',
            animation: 'slideDown 0.3s ease',
          }}>
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                style={{
                  background: location.pathname === item.id ? theme.primary : 'transparent',
                  border: 'none',
                  color: theme.white,
                  padding: '15px',
                  textAlign: 'left',
                  fontSize: '1.1rem',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  transform: 'translateX(0)',
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = theme.primary;
                  e.target.style.transform = 'translateX(10px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = location.pathname === item.id ? theme.primary : 'transparent';
                  e.target.style.transform = 'translateX(0)';
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/classes" element={<Classes />} />
          <Route path="/admission" element={<Admission />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer style={{
        backgroundColor: theme.secondary,
        color: '#aaa',
        padding: '60px 20px 30px',
        marginTop: '40px'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: window.innerWidth < 768 ? '1fr' : 'repeat(3,1fr)',
          gap: '40px',
          textAlign: window.innerWidth < 768 ? 'center' : 'left',
          marginBottom: '40px',
          alignItems: 'start',
        }}>

          {/* About */}
          <div>
            {!logoError && (
              <img
                src={logo}
                alt="Gundadi Sports Academy Logo"
                style={{
                  width: '160px',
                  height: 'auto',
                  marginBottom: '10px',
                  transition: 'transform 0.4s ease, box-shadow 0.4s ease',
                  borderRadius: '10px',
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = "scale(1.1)";
                  e.target.style.boxShadow = "0 0 30px rgba(177, 18, 38, 0.5)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = "scale(1)";
                  e.target.style.boxShadow = "none";
                }}
                onTouchStart={(e) => {
                  e.target.style.transform = "scale(1.1)";
                  e.target.style.boxShadow = "0 0 30px rgba(177, 18, 38, 0.5)";
                }}
                onTouchEnd={(e) => {
                  e.target.style.transform = "scale(1)";
                  e.target.style.boxShadow = "none";
                }}
              />
            )}

            <h3 style={{
              color: theme.white,
              fontSize: 'clamp(1.2rem, 4vw, 1.5rem)',
              letterSpacing: '2px',
              marginBottom: '15px',
              transition: 'all 0.4s ease',
              cursor: 'pointer',
              display: 'inline-block',
            }}
              onMouseEnter={(e) => {
                e.target.style.color = theme.primary;
                e.target.style.letterSpacing = "4px";
                e.target.style.transform = "scale(1.05)";
              }}
              onMouseLeave={(e) => {
                e.target.style.color = theme.white;
                e.target.style.letterSpacing = "2px";
                e.target.style.transform = "scale(1)";
              }}
              onTouchStart={(e) => {
                e.target.style.color = theme.primary;
                e.target.style.letterSpacing = "4px";
                e.target.style.transform = "scale(1.05)";
              }}
              onTouchEnd={(e) => {
                e.target.style.color = theme.white;
                e.target.style.letterSpacing = "2px";
                e.target.style.transform = "scale(1)";
              }}
            >
              GUNDADI SPORTS ACADEMY
            </h3>

            <p style={{
              fontSize: 'clamp(0.9rem, 2.5vw, 0.95rem)',
              lineHeight: '1.6',
              color: '#ccc',
              margin: '0',
              textAlign: window.innerWidth < 768 ? 'center' : 'left',
              maxWidth: '100%',
              paddingRight: window.innerWidth < 768 ? '0' : '20px',
            }}>
              Dedicated to building strong, disciplined, and confident individuals
              through professional training in Karate, Yoga, and Fitness.
            </p>

            {/* Social Media Icons */}
            <div style={{
              marginTop: '40px',
              display: 'flex',
              gap: '30px',
              justifyContent: window.innerWidth < 768 ? 'center' : 'flex-start'
            }}>

              {/* YouTube */}
              <a
                href="https://youtube.com/@GundadiSportsAcademy"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: '32px',
                  color: '#ccc',
                  transition: 'all 0.3s ease',
                  display: 'inline-block',
                  filter: 'drop-shadow(0 0 5px rgba(255,0,0,0.3))',
                  WebkitTapHighlightColor: 'transparent',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#FF0000";
                  e.currentTarget.style.transform = "scale(1.2) rotate(5deg)";
                  e.currentTarget.style.filter = "drop-shadow(0 0 10px #FF0000)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#ccc";
                  e.currentTarget.style.transform = "scale(1) rotate(0)";
                  e.currentTarget.style.filter = "drop-shadow(0 0 5px rgba(255,0,0,0.3))";
                }}
                onTouchStart={(e) => {
                  e.currentTarget.style.color = "#FF0000";
                  e.currentTarget.style.transform = "scale(1.2) rotate(5deg)";
                  e.currentTarget.style.filter = "drop-shadow(0 0 10px #FF0000)";
                }}
                onTouchEnd={(e) => {
                  e.currentTarget.style.color = "#ccc";
                  e.currentTarget.style.transform = "scale(1) rotate(0)";
                  e.currentTarget.style.filter = "drop-shadow(0 0 5px rgba(255,0,0,0.3))";
                }}
              >
                <FaYoutube />
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/gundadisportsacademy?igsh=MTU2ZzAza21ja285cg=="
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: '32px',
                  color: '#ccc',
                  transition: 'all 0.3s ease',
                  display: 'inline-block',
                  filter: 'drop-shadow(0 0 5px rgba(225,48,108,0.3))',
                  WebkitTapHighlightColor: 'transparent',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#E1306C";
                  e.currentTarget.style.transform = "scale(1.2) rotate(-5deg)";
                  e.currentTarget.style.filter = "drop-shadow(0 0 10px #E1306C)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#ccc";
                  e.currentTarget.style.transform = "scale(1) rotate(0)";
                  e.currentTarget.style.filter = "drop-shadow(0 0 5px rgba(225,48,108,0.3))";
                }}
                onTouchStart={(e) => {
                  e.currentTarget.style.color = "#E1306C";
                  e.currentTarget.style.transform = "scale(1.2) rotate(-5deg)";
                  e.currentTarget.style.filter = "drop-shadow(0 0 10px #E1306C)";
                }}
                onTouchEnd={(e) => {
                  e.currentTarget.style.color = "#ccc";
                  e.currentTarget.style.transform = "scale(1) rotate(0)";
                  e.currentTarget.style.filter = "drop-shadow(0 0 5px rgba(225,48,108,0.3))";
                }}
              >
                <FaInstagram />
              </a>

              {/* Facebook */}
              <a
                href="https://facebook.com/gundadisportsacademy"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: '32px',
                  color: '#ccc',
                  transition: 'all 0.3s ease',
                  display: 'inline-block',
                  filter: 'drop-shadow(0 0 5px rgba(24,119,242,0.3))',
                  WebkitTapHighlightColor: 'transparent',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#1877F2";
                  e.currentTarget.style.transform = "scale(1.2) translateY(-5px)";
                  e.currentTarget.style.filter = "drop-shadow(0 0 10px #1877F2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#ccc";
                  e.currentTarget.style.transform = "scale(1) translateY(0)";
                  e.currentTarget.style.filter = "drop-shadow(0 0 5px rgba(24,119,242,0.3))";
                }}
                onTouchStart={(e) => {
                  e.currentTarget.style.color = "#1877F2";
                  e.currentTarget.style.transform = "scale(1.2) translateY(-5px)";
                  e.currentTarget.style.filter = "drop-shadow(0 0 10px #1877F2)";
                }}
                onTouchEnd={(e) => {
                  e.currentTarget.style.color = "#ccc";
                  e.currentTarget.style.transform = "scale(1) translateY(0)";
                  e.currentTarget.style.filter = "drop-shadow(0 0 5px rgba(24,119,242,0.3))";
                }}
              >
                <FaFacebook />
              </a>

            </div>
          </div>

          {/* Quick Links */}
          <div style={{
            textAlign: window.innerWidth < 768 ? 'center' : 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: window.innerWidth < 768 ? 'center' : 'center',
          }}>
            <h4 style={{
              color: theme.white,
              marginBottom: '20px',
              fontSize: 'clamp(1.1rem, 3vw, 1.2rem)',
              borderBottom: `2px solid ${theme.primary}`,
              paddingBottom: '10px',
              display: 'inline-block',
              textAlign: 'center',
            }}>
              Quick Links
            </h4>

            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              width: '100%',
            }}>
              {['/', '/classes', '/admission', '/contact'].map(link => (
                <li key={link} style={{ marginBottom: '12px', width: '100%', textAlign: 'center' }}>
                  <button
                    onClick={() => handleNavigate(link)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#ccc',
                      cursor: 'pointer',
                      padding: '8px 15px',
                      fontSize: 'clamp(0.95rem, 2.5vw, 1rem)',
                      transition: 'all 0.3s ease',
                      position: 'relative',
                      display: 'inline-block',
                      borderRadius: '5px',
                      WebkitTapHighlightColor: 'transparent',
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.color = theme.primary;
                      e.target.style.transform = "translateX(5px)";
                      e.target.style.backgroundColor = 'rgba(177, 18, 38, 0.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = '#ccc';
                      e.target.style.transform = "translateX(0)";
                      e.target.style.backgroundColor = 'transparent';
                    }}
                    onTouchStart={(e) => {
                      e.target.style.color = theme.primary;
                      e.target.style.transform = "translateX(5px)";
                      e.target.style.backgroundColor = 'rgba(177, 18, 38, 0.1)';
                    }}
                    onTouchEnd={(e) => {
                      e.target.style.color = '#ccc';
                      e.target.style.transform = "translateX(0)";
                      e.target.style.backgroundColor = 'transparent';
                    }}
                  >
                    {link === '/' ? 'Home' : link.slice(1).charAt(0).toUpperCase() + link.slice(2)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{
              color: theme.white,
              marginBottom: '20px',
              fontSize: 'clamp(1.1rem, 3vw, 1.2rem)',
              borderBottom: `2px solid ${theme.primary}`,
              paddingBottom: '10px',
              display: 'inline-block'
            }}>
              Contact
            </h4>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '15px'
            }}>

              <p style={{
                fontSize: 'clamp(0.9rem, 2.5vw, 0.95rem)',
                color: '#ccc',
                margin: 0,
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                flexWrap: 'wrap',
                justifyContent: window.innerWidth < 768 ? 'center' : 'flex-start'
              }}>
                <span style={{ fontSize: '1.2rem' }}>📞</span>
                <a
                  href="tel:8328306439"
                  style={{
                    color: '#ccc',
                    textDecoration: 'none',
                    transition: 'color 0.3s ease',
                    WebkitTapHighlightColor: 'transparent',
                  }}
                  onMouseEnter={(e) => e.target.style.color = theme.primary}
                  onMouseLeave={(e) => e.target.style.color = '#ccc'}
                  onTouchStart={(e) => e.target.style.color = theme.primary}
                  onTouchEnd={(e) => e.target.style.color = '#ccc'}
                >
                  8328306439
                </a>
              </p>

              <p style={{
                fontSize: 'clamp(0.9rem, 2.5vw, 0.95rem)',
                color: '#ccc',
                margin: 0,
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                flexWrap: 'wrap',
                justifyContent: window.innerWidth < 768 ? 'center' : 'flex-start'
              }}>
                <span style={{ fontSize: '1.2rem' }}>✉️</span>
                <a
                  href="mailto:gundadisportsacademy@gmail.com"
                  style={{
                    color: '#ccc',
                    textDecoration: 'none',
                    transition: 'color 0.3s ease',
                    wordBreak: 'break-all',
                    WebkitTapHighlightColor: 'transparent',
                  }}
                  onMouseEnter={(e) => e.target.style.color = theme.primary}
                  onMouseLeave={(e) => e.target.style.color = '#ccc'}
                  onTouchStart={(e) => e.target.style.color = theme.primary}
                  onTouchEnd={(e) => e.target.style.color = '#ccc'}
                >
                  gundadisportsacademy@gmail.com
                </a>
              </p>

              <p style={{
                fontSize: 'clamp(0.9rem, 2.5vw, 0.95rem)',
                color: '#ccc',
                margin: 0,
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                flexWrap: 'wrap',
                justifyContent: window.innerWidth < 768 ? 'center' : 'flex-start'
              }}>
                <span style={{ fontSize: '1.2rem' }}>📍</span>
                <span>
                  Shanthinagar, North Lallaguda,<br />
                  Secunderabad - 500017
                </span>
              </p>

            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div style={{
          textAlign: 'center',
          paddingTop: '25px',
          borderTop: '1px solid #333',
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '25px 20px 0'
        }}>
          <p style={{
            fontSize: 'clamp(0.8rem, 2vw, 0.85rem)',
            color: '#888',
            margin: 0,
            lineHeight: '1.6'
          }}>
            © 2026 Gundadi Sports Academy. All rights reserved.
            <br />
            <span style={{ color: theme.primary, fontWeight: 'bold' }}>
              “40% Spirituality • 30% Passion • 30% Skill — The Formula for True Excellence.”
            </span>
          </p>
        </div>

      </footer>

      {/* Add global styles for animations */}
      <style>
        {`
          @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
          }
          
          @keyframes glow {
            0% { text-shadow: 0 0 10px rgba(255,255,255,0.3); }
            50% { text-shadow: 0 0 20px rgba(177,18,38,0.5); }
            100% { text-shadow: 0 0 10px rgba(255,255,255,0.3); }
          }
          
          @keyframes slideIn {
            from { width: 0; }
            to { width: 100%; }
          }
          
          @keyframes slideDown {
            from { 
              opacity: 0;
              transform: translateY(-20px);
            }
            to { 
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes slideUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes rotate {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(360deg);
            }
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }

          @keyframes zoomIn {
            from {
              transform: scale(0.9);
              opacity: 0;
            }
            to {
              transform: scale(1);
              opacity: 1;
            }
          }

          @keyframes bounce {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-5px);
            }
          }

          @keyframes slowZoom {
            0% { transform: scale(1); }
            100% { transform: scale(1.1); }
          }

          @keyframes shrinkProgress {
            from { width: 100%; }
            to { width: 0%; }
          }

          /* Hide scrollbar for Chrome, Safari and Opera */
          nav::-webkit-scrollbar {
            display: none;
          }

          /* Smooth scrolling for the whole page */
          html {
            scroll-behavior: smooth;
          }

          /* Custom focus styles */
          *:focus {
            outline: none;
          }

          /* Loading animation for images */
          img {
            transition: all 0.3s ease;
          }
        `}
      </style>
    </div>
  );
};

// Main export wrapped with Router
const Karate = () => {
  return (
    <Router>
      <KarateApp />
    </Router>
  );
};

export default Karate;