import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { Box, HStack, Link, IconButton } from "@chakra-ui/react";

const socials = [
  {
    icon: faEnvelope,
    url: "mailto:hussainsori88@gmail.com",
  },
  {
    icon: faGithub,
    url: "https://github.com/HusseinAlsari",
  },
  {
    icon: faLinkedin,
    url: "https://www.linkedin.com/in/hussein-alsari-986a5720b/",
  },
];

const Header = () => {
  const handleClick = (anchor) => () => {
    const id = `${anchor}-section`;
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
      <Box
          position="fixed"
          top={0}
          left={0}
          right={0}
          translateY={0}
          transitionProperty="transform"
          transitionDuration=".3s"
          transitionTimingFunction="ease-in-out"
          backgroundColor="#18181b"
          zIndex={1000}
      >
        <Box color="white" maxWidth="1280px" margin="0 auto">
          <HStack px={16} py={4} justifyContent="space-between" alignItems="center">

            {/* Social Media Links */}
            <nav>
              <HStack spacing={4}>
                {socials.map((social, index) => (
                    <IconButton
                        key={index}
                        as="a"
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        icon={<FontAwesomeIcon icon={social.icon} />}
                        aria-label="social link"
                        variant="ghost"
                        color="white"
                        _hover={{ color: "teal.300" }}
                    />
                ))}
              </HStack>
            </nav>

            {/* Navigation Links */}
            <nav>
              <HStack spacing={8}>
                <Link onClick={handleClick("projects")}>Projects</Link>
                <Link onClick={handleClick("contact")}>Contact Me</Link>
              </HStack>
            </nav>

          </HStack>
        </Box>
      </Box>
  );
};

export default Header;
