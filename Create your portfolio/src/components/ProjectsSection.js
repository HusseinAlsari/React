import React from "react";
import FullScreenSection from "./FullScreenSection";
import { Box, Heading, Image, Text } from "@chakra-ui/react";

// Projects data
const projects = [
  {
    title: "React Space",
    description:
        "Handy tool belt to create amazing AR components in a React app, with redux integration via middleware️",
    getImageSrc: () => require("../images/photo1.jpg"),
  },
  {
    title: "React Infinite Scroll",
    description:
        "A scrollable bottom sheet with virtualisation support, native animations at 60 FPS and fully implemented in JS land 🔥️",
    getImageSrc: () => require("../images/photo2.jpg"),
  },
  {
    title: "Photo Gallery",
    description:
        "A One-stop shop for photographers to share and monetize their photos, allowing them to have a second source of income",
    getImageSrc: () => require("../images/photo3.jpg"),
  },
  {
    title: "Event planner",
    description:
        "A mobile application for leisure seekers to discover unique events and activities in their city with a few taps",
    getImageSrc: () => require("../images/photo4.jpg"),
  },
];

// Card component defined inline
const Card = ({ title, description, imageSrc }) => (
    <Box
        borderRadius="md"
        overflow="hidden"
        boxShadow="lg"
        bg="white"
        _hover={{ transform: "scale(1.05)", transition: "0.3s" }}
    >
      <Image
          src={imageSrc}
          alt={title}
          objectFit="cover"
          width="100%"
          height="200px"
      />
      <Box p={4}>
        <Heading as="h3" size="md" mb={2}>
          {title}
        </Heading>
        <Text fontSize="sm" color="gray.700">
          {description}
        </Text>
      </Box>
    </Box>
);

const ProjectsSection = () => {
  return (
      <FullScreenSection
          backgroundColor="#14532d"
          isDarkBackground
          p={[4, 8]}
          alignItems="flex-start"
          spacing={[4, 8]}
      >
        <Heading as="h1" id="projects-section">
          Featured Projects
        </Heading>

        <Box
            display="grid"
            gridTemplateColumns={["1fr", "repeat(2, 1fr)", "repeat(3, 1fr)"]}
            gridGap={8}
        >
          {projects.map((project) => (
              <Card
                  key={project.title}
                  title={project.title}
                  description={project.description}
                  imageSrc={project.getImageSrc()}
              />
          ))}
        </Box>
      </FullScreenSection>
  );
};

export default ProjectsSection;
