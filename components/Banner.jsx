"use client";
import Image from "next/image";
import Link from "next/link";

const { Flex, Text, Button } = require("@chakra-ui/react");

const Banner = ({
  imageUrl,
  purpose,
  title,
  title2,
  desc1,
  desc2,
  linkName,
  buttonText,
}) => (
  <Flex
    flexWrap={"wrap"}
    justifyContent={"center"}
    alignItems={"center"}
    m={"10"}
  >
    <Image src={imageUrl} width={500} height={300} alt="banner" />
    <Text color={"gray.500"} fontSize={"sm"} fontWeight={"medium"}>
      {purpose}
    </Text>
    <Text fontSize={"lg"} fontWeight={"bold"}>
      {title} <br />
      {title2}
    </Text>
    <Text
      fontSize={"3xl"}
      paddingBottom={"3"}
      color={"gray.700"}
      fontWeight={"bold"}
    >
      {desc1} <br />
      {desc2}
    </Text>
    <Button fontSize={"xl"}>
      <Link href={linkName}>{buttonText}</Link>
    </Button>
  </Flex>
);

export default Banner;
