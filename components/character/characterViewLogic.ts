import { useAppDispatch } from "@/redux/hooks";
import { setSelectedCharacter } from "@/redux/videoSlicer";
import { useRouter } from "expo-router";

export const handleMessage = (event: any) => {
  console.log("Message ");
  const dispatch = useAppDispatch();
  const router = useRouter();
  try {
    const data = JSON.parse(event.nativeEvent.data);
    if (data.type === "navigate") {
      const characterId = data.character;
      switch (characterId) {
        default:
          console.log(characterId);
          dispatch(setSelectedCharacter(characterId));
          router.push({
            pathname: "/(public)/(tabs)/Character",
            params: {
              characterId: characterId,
            },
          });
      }
    }
  } catch (error) {
    console.error("Message parsing error:", error);
  }
};
