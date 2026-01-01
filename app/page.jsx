"use client";
import Banner from "@/components/Banner";
import { Box, Flex } from "@chakra-ui/react";

export default function Home() {
  return (
    <Box>
      <Banner
        purpose={"RENT A HOME "}
        title={"Rental Homes For"}
        title2={"Everone"}
        desc1={"Explore"}
        desc2={"And More"}
        buttonText={"Explore Renting"}
        linkName={"/search?purpose=for-rent"}
        imageUrl={
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrtIq5-Ekqrv13qBtUlwpjvEo9uPbOqdDSVRLnIDU4Q2rBCLwKBwIAX1c&s"
        }
      />
      <Flex flexWrap={"Wrap"}>
        {/* Fetch the properties and map over them */}
      </Flex>
      <Banner
        purpose={"BUY A HOME "}
        title={"Find, Buy & Own Your"}
        title2={"Dream Home"}
        desc1={"Explore"}
        desc2={"And More"}
        buttonText={"Explore Buying"}
        linkName={"/search?purpose=for-sale"}
        imageUrl={
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrtIq5-Ekqrv13qBtUlwpjvEo9uPbOqdDSVRLnIDU4Q2rBCLwKBwIAX1c&s"
        }
      />
    </Box>
  );
}
