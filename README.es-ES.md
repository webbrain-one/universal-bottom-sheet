

# Universal Bottom Sheet
Un componente de hoja inferior que combina [Gorhom Bottom Sheet](https://github.com/gorhom/react-native-bottom-sheet) y [Vaul](https://github.com/emilkowalski/vaul) para una experiencia fluida y responsiva tanto en móvil como en web.

![Hoja Inferior](./github.gif)

> **Nota:** Este no es un paquete independiente. Es un envoltorio alrededor de Gorhom Bottom Sheet y Vaul para usarlo tanto en móvil como en web. Debes instalar Gorhom Bottom Sheet y Vaul por separado para utilizar este componente.


### Instalación
Recomiendo seguir la [guía de instalación](https://ui.gorhom.dev/components/bottom-sheet/) de la Hoja Inferior de Gorhom

```bash
npm install @gorhom/bottom-sheet@^4
```
o
```bash
yarn add @gorhom/bottom-sheet@^4

```
### Dependencias Externas
Asegúrate de instalar las siguientes dependencias externas
```bash
npm install react-native-reanimated react-native-gesture-handler
```
o
```bash
yarn add react-native-reanimated react-native-gesture-handler
```
o con expo
```bash
npx expo install react-native-reanimated react-native-gesture-handler
```
### Soporte para Web
Asegúrate de instalar las siguientes dependencias
```bash
npm install vaul
```
o
```bash
yarn add vaul
```

### Estilos con NativeWind (Opcional)

Este ejemplo utiliza [NativeWind](https://www.nativewind.dev/v4/overview/) para los estilos. Puedes usar cualquier otra biblioteca de estilos de tu elección.

Sigue la guía de instalación [aquí](https://www.nativewind.dev/v4/getting-started/react-native)


### Uso
A continuación se muestra un ejemplo de uso del componente:

El módulo `ui/bottom-sheet` exporta los siguientes componentes:

- `BottomSheetModal`
- `BottomSheetModalProvider`
- `BottomSheetView`
- `BottomSheetTrigger`
- `BottomSheetHandle`
- `BottomSheetScrollView`


Los archivos se encuentran en el directorio [`ui/bottom-sheet`](https://github.com/adebayoileri/universal-bottom-sheet/tree/main/packages/ui/bottom-sheet). Copia los archivos a tu proyecto e impórtalos como se muestra a continuación:

```tsx
"use client";

import React, { useCallback, useMemo, useRef } from "react";
import { Text } from "ui/text";
import { View } from "ui/view";
import {
  BottomSheetModal,
  BottomSheetView,
  BottomSheetTrigger,
  BottomSheetHandle,
} from "ui/bottom-sheet";
import { Pressable, Platform } from "react-native";
import { useSharedValue } from "react-native-reanimated";

export function Home() {
  const [isOpen, setIsOpen] = React.useState(false);

  const animatedIndex = useSharedValue<number>(0);
  const animatedPosition = useSharedValue<number>(0);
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
          <BottomSheetView className="flex-1 items-center">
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
      </View>
    </View>
  );
}
```
### Autor

#### [Adebayo Ilerioluwa](https://github.com/adebayoileri)
