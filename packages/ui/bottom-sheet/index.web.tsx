import { ComponentProps, FC, Fragment, forwardRef, useMemo } from "react";
import { Platform } from "react-native";
import { Drawer } from "vaul";
import { convertSnapPoints } from "./util";
import { BSHandleProps, BottomSheetViewProps } from "./types";

const BottomSheet = Fragment;

const BottomSheetView = forwardRef<
  HTMLDivElement,
  BottomSheetViewProps & { ref?: React.Ref<HTMLDivElement> }
>(({ children, className, title = "Universal Bottom Sheet" }, ref) => (
  <Drawer.Portal>
    <Drawer.Overlay className="fixed inset-0 bg-black/40" />
    <Drawer.Content
      ref={ref}
      className={`bg-white shadow-lg flex flex-col rounded-t-[10px] h-full mt-24 fixed bottom-0 left-0 right-0 ${className}`}
    >
      <Drawer.Title
        className="sr-only"
        style={{
          position: "absolute",
          width: "1px",
          height: "1px",
          padding: 0,
          margin: "-1px",
          overflow: "hidden",
          clip: "rect(0, 0, 0, 0)",
          whiteSpace: "nowrap",
          border: 0,
        }}
      >
        {title}
      </Drawer.Title>
      {children}
    </Drawer.Content>
  </Drawer.Portal>
));

const BottomSheetModalProvider = Fragment;

type BottomSheetModal = ComponentProps<typeof Drawer.Content>;

const BottomSheetModal = ({
  children,
  isOpen,
  snapPoints,
  ...rest
}: {
  children: React.ReactNode;
  isOpen?: boolean;
  snapPoints?: string[];
}) => {
  const combinedSnapPoints = useMemo(() => {
    // Vaul uses different snap points format
    return convertSnapPoints(snapPoints || []);
  }, [snapPoints]);

  return (
    <Drawer.Root {...rest} snapPoints={combinedSnapPoints}>
      {children}
    </Drawer.Root>
  );
};

const BottomSheetScrollView = ({ children }: { children: React.ReactNode }) => (
  <>{children} </>
);

const BottomSheetTrigger = Platform.OS === "web" ? Drawer.Trigger : Fragment;

const BottomSheetHandle: FC<
  BSHandleProps & {
    className?: string;
    animatedIndex?: number;
    animatedPosition?: number;
  }
> = ({ animatedIndex = undefined, animatedPosition = undefined, ...rest }) => {
  if (Platform.OS === "web") return <Drawer.Handle {...rest} />;
  return <Fragment />;
};

export {
  BottomSheet,
  BottomSheetTrigger,
  BottomSheetView,
  BottomSheetModalProvider,
  BottomSheetModal,
  BottomSheetScrollView,
  BottomSheetHandle,
};
