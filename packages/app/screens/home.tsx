"use client";

import React, { useCallback, useMemo, useRef } from "react";

// Configure React Native Web StyleSheet for dark mode support - client side only
if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  try {
    const RN = require('react-native');
    if (RN?.StyleSheet?.setFlag) {
      RN.StyleSheet.setFlag('darkMode', 'class');
    }
  } catch (error) {
    // Silently ignore if not available
  }
}
import { Text } from "ui/text";
import { View } from "ui/view";
import {
  BottomSheetModal,
  BottomSheetView,
  BottomSheetTrigger,
  BottomSheetHandle,
} from "ui/bottom-sheet";
import { Pressable, Platform } from "react-native";

// Conditional import for react-native-reanimated to avoid worklet errors on web
const useReanimated = () => {
  if (Platform.OS === 'web') {
    return {
      useSharedValue: (value: number) => ({ value }),
    };
  } else {
    // Dynamic import for native
    const { useSharedValue } = require('react-native-reanimated');
    return { useSharedValue };
  }
};

export function Home() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isClient, setIsClient] = React.useState(false);
  const { useSharedValue } = useReanimated();

  const animatedIndex = useSharedValue(0);
  const animatedPosition = useSharedValue(0);

  // Ensure we're on the client side before rendering interactive components
  React.useEffect(() => {
    setIsClient(true);
  }, []);
  // ref
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);

  // bottomSheetModalRef
  console.log({ bottomSheetModalRef });

  // variables
  const snapPoints = useMemo(() => [600, "20%", "50%", "70%", "95%"], []);

  // callbacks
  const handlePresentModalPress = useCallback(() => {
    // bottomSheetWebRef.current?.focus();

    if (isOpen) {
      bottomSheetModalRef.current?.dismiss();
      setIsOpen(false);
    } else {
      bottomSheetModalRef.current?.present();
      setIsOpen(true);
    }
  }, [isOpen]);

  const handleSheetChanges = useCallback((index: number) => {
    console.log("handleSheetChanges", index);
  }, []);

  return (
    <View className="flex flex-1 justify-center items-center">
      <View className="p-1 rounded-md">
        {Platform.OS !== "web" && ( // Use this condition if you want to control the modal from outside for only mobile
          <Pressable onPress={handlePresentModalPress}>
            <Text>Present Modal</Text>
          </Pressable>
        )}

        {!isClient && Platform.OS === "web" && (
          <Text>Loading...</Text>
        )}

        {isClient && (
          <BottomSheetModal
            ref={bottomSheetModalRef}
            index={1}
            // open={isOpen} Use this prop if you want to control the modal from outside for web
            snapPoints={snapPoints}
            onChange={handleSheetChanges}
            handleComponent={() => (
              <BottomSheetHandle
                className="bg-green-300 mt-2"
                animatedIndex={animatedIndex}
                animatedPosition={animatedPosition}
              />
            )}
          >
            {Platform.OS === "web" && (
              <>
                <BottomSheetTrigger>
                  <Text>Present Modal</Text>
                </BottomSheetTrigger>
              </>
            )}
            <BottomSheetView className="flex-1 items-center" title="Bottom Sheet Modal">
              {Platform.OS === "web" && (
                <BottomSheetHandle
                  className="bg-gray-300 mt-2"
                  animatedIndex={animatedIndex}
                  animatedPosition={animatedPosition}
                />
              )}
              <Text className="mt-10">Awesome 🎉</Text>
            </BottomSheetView>
          </BottomSheetModal>
        )}
      </View>
    </View>
  );
}
