import React, { useState } from 'react';
import { Rocket, Cat, TreePine, Globe, Brain, Palette, Music, Gamepad2 } from 'lucide-react';

const FunFactMachine = () => {
  const [currentFact, setCurrentFact] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const funFacts = {
    space: [
      "A day on Venus is longer than its year! Venus takes 243 Earth days to rotate once, but only 225 Earth days to orbit the Sun.",
      "If you could drive a car to space at highway speeds, it would take you about an hour to reach the edge of space.",
      "Neutron stars are so dense that a teaspoon of neutron star material would weigh about 6 billion tons.",
      "There are more stars in the universe than grains of sand on all the beaches on Earth.",
      "Saturn's moon Titan has lakes and rivers, but they're made of liquid methane and ethane instead of water!"
    ],
    animals: [
      "Octopuses have three hearts and blue blood! Two hearts pump blood to the gills, while the third pumps to the rest of the body.",
      "A group of flamingos is called a 'flamboyance' - which is quite fitting for these fabulous pink birds!",
      "Honey badgers can run backwards as fast as they can run forwards.",
      "Sea otters hold hands while sleeping to prevent drifting apart in the ocean currents.",
      "A shrimp's heart is located in its head, and it has 10 pairs of legs!"
    ],
    nature: [
      "Bananas are berries, but strawberries aren't! Botanically speaking, berries have seeds inside their flesh.",
      "Trees can communicate with each other through an underground network of fungi called the 'wood wide web.'",
      "Lightning strikes the Earth about 100 times every second, that's 8.6 million times per day!",
      "The smell of rain has a name: petrichor. It comes from oils from plants and a compound released by bacteria.",
      "Some bamboo species can grow up to 3 feet in a single day!"
    ],
    history: [
      "Cleopatra lived closer in time to the Moon landing (1969) than to the construction of the Great Pyramid of Giza.",
      "The shortest war in history lasted only 38-45 minutes between Britain and Zanzibar in 1896.",
      "Napoleon wasn't actually short - he was 5'7\", which was average height for men in the 18th century.",
      "The Great Wall of China isn't visible from space with the naked eye, despite popular belief.",
      "Vikings didn't actually wear horned helmets - that's a myth created by 19th-century opera costumes!"
    ],
    science: [
      "Your body contains about 37.2 trillion cells, but you also host roughly the same number of bacterial cells!",
      "Glass is actually a liquid that flows very, very slowly. Very old glass windows are thicker at the bottom.",
      "A single bolt of lightning contains enough energy to power a 100-watt light bulb for 3 months.",
      "Diamonds rain on Neptune and Uranus due to the extreme pressure and carbon in their atmospheres.",
      "You share 50% of your DNA with bananas and 60% with fruit flies!"
    ],
    arts: [
      "The Mona Lisa has no eyebrows because it was fashionable in Renaissance Florence to shave them off.",
      "Vincent van Gogh only sold one painting during his lifetime: 'The Red Vineyard.'",
      "The color blue was once more valuable than gold because the pigment was made from rare lapis lazuli stones.",
      "Beethoven was completely deaf when he composed his 9th Symphony, one of his greatest masterpieces.",
      "The largest art theft in history occurred at the Isabella Stewart Gardner Museum in 1990 - 13 pieces worth $500 million were stolen and never recovered."
    ],
    music: [
      "The song 'Happy Birthday to You' was copyrighted until 2016 and earned millions in royalties each year.",
      "Listening to music releases dopamine in your brain, the same chemical released when you eat food or fall in love.",
      "The longest officially released song is 'The Rise and Fall of Bossanova' by PC III, lasting 13 hours, 23 minutes, and 32 seconds.",
      "Mozart's brain was smaller than average, but the area responsible for spatial reasoning was 25% larger than normal.",
      "Crickets can tell you the temperature! Count the chirps in 14 seconds and add 40 to get the temperature in Fahrenheit."
    ],
    technology: [
      "The first computer bug was an actual bug - a moth trapped in a Harvard computer in 1947.",
      "More than 90% of the world's data has been created in the last two years alone.",
      "The average smartphone today has more computing power than the computers that sent Apollo 11 to the moon.",
      "Email was invented before the World Wide Web - the first email was sent in 1971, while the web was created in 1989.",
      "The word 'robot' comes from the Czech word 'robota,' which means 'forced labor' or 'drudgery.'"
    ]
  };

  const categories = [
    { id: 'space', name: 'Space', icon: Rocket, color: '#7F00FF' },
    { id: 'animals', name: 'Animals', icon: Cat, color: '#10B981' },
    { id: 'nature', name: 'Nature', icon: TreePine, color: '#059669' },
    { id: 'history', name: 'History', icon: Globe, color: '#F59E0B' },
    { id: 'science', name: 'Science', icon: Brain, color: '#06B6D4' },
    { id: 'arts', name: 'Arts', icon: Palette, color: '#EC4899' },
    { id: 'music', name: 'Music', icon: Music, color: '#6366F1' },
    { id: 'technology', name: 'Technology', icon: Gamepad2, color: '#64748B' }
  ];

  const generateFunFact = (categoryId) => {
    setIsAnimating(true);

    setTimeout(() => {
      const facts = funFacts[categoryId];
      const randomFact = facts[Math.floor(Math.random() * facts.length)];
      const category = categories.find(cat => cat.id === categoryId);

      setCurrentFact({
        text: randomFact,
        category: category.name,
        color: category.color
      });

      setIsAnimating(false);
    }, 300);
  };

  // Inline styles
  const containerStyle = {
    minHeight: '100vh',
    padding: '30px',
    fontFamily: 'Arial, sans-serif',
    background: 'linear-gradient(135deg, #1e3a8a, #7c3aed, #ec4899)',
    color: 'white'
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '20px',
    marginBottom: '40px'
  };

  const buttonStyle = (color) => ({
    backgroundColor: color,
    padding: '20px',
    borderRadius: '20px',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    fontWeight: 'bold',
    border: 'none',
    transition: 'transform 0.3s, box-shadow 0.3s',
  });

  const factBoxStyle = (color) => ({
    backgroundColor: '#ffffff20',
    padding: '20px',
    borderRadius: '20px',
    border: '1px solid #ffffff30',
    maxWidth: '800px',
    margin: '0 auto',
  });

  const categoryHeaderStyle = (color) => ({
    backgroundColor: color,
    padding: '15px',
    borderRadius: '15px',
    textAlign: 'center',
    marginBottom: '15px',
    fontWeight: 'bold'
  });

  return (
    <div style={containerStyle}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 'bold' }}>🎲 Fun Fact Machine</h1>
        <p>Click on any category below to discover amazing facts!</p>
      </div>

      <div style={gridStyle}>
        {categories.map((category) => {
          const IconComponent = category.icon;
          return (
            <button
              key={category.id}
              onClick={() => generateFunFact(category.id)}
              style={buttonStyle(category.color)}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              <IconComponent size={40} />
              <span style={{ marginTop: '10px' }}>{category.name}</span>
            </button>
          );
        })}
      </div>

      <div style={factBoxStyle()}>
        {currentFact ? (
          <div style={{ opacity: isAnimating ? 0 : 1, transition: 'all 0.5s' }}>
            <div style={categoryHeaderStyle(currentFact.color)}>
              {currentFact.category} Fun Fact
            </div>
            <p style={{ textAlign: 'center', fontSize: '1.2rem', marginBottom: '20px' }}>
              {currentFact.text}
            </p>
            <div style={{ textAlign: 'center', fontWeight: 'bold' }}>🎉 Mind = Blown!</div>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '50px 0' }}>
            <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🤔</div>
            <h2 style={{ fontSize: '2rem', marginBottom: '10px' }}>Ready to Learn Something Amazing?</h2>
            <p>Choose a category above to get started with your first fun fact!</p>
          </div>
        )}

        {isAnimating && (
          <div style={{ textAlign: 'center', padding: '50px 0' }}>
            <div style={{ fontSize: '2rem', marginBottom: '10px', animation: 'spin 1s linear infinite' }}>⚡</div>
            <p>Generating amazing fact...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FunFactMachine;
