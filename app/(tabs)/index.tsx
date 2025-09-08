import React from "react";
import { Dimensions, StyleSheet } from "react-native";
import { Gesture, GestureDetector, GestureHandlerRootView } from "react-native-gesture-handler";
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";
import FranceMap from "../../assets/images/france.svg";


const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get("window");

// Taille de base du SVG = taille écran
const BASE_W = SCREEN_W;
const BASE_H = SCREEN_H;

// limites de zoom
const MIN_SCALE = 1.5;
const MAX_SCALE = 4;

export default function IndexScreen() {
  const scale = useSharedValue(1.5);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const savedScale = useSharedValue(1);
  const savedTranslateX = useSharedValue(0);
  const savedTranslateY = useSharedValue(0);

  // helper clamp (optimisé pour worklet)
  const clamp = (v: number, min: number, max: number) => {
    'worklet';
    return Math.max(min, Math.min(v, max));
  };

  // Fonction pour calculer les limites de pan (optimisée)
  const calculatePanLimits = (currentScale: number) => {
    'worklet';
    const scaledW = BASE_W * currentScale;
    const scaledH = BASE_H * currentScale;

    const maxTranslateX = scaledW > SCREEN_W ? (scaledW - SCREEN_W) / 2 : 0;
    const maxTranslateY = scaledH > SCREEN_H ? (scaledH - SCREEN_H) / 4 : 0;

    return {
      minX: -maxTranslateX,
      maxX: maxTranslateX,
      minY: -maxTranslateY,
      maxY: maxTranslateY,
    };
  };

  // Pinch gesture (zoom)
  const pinchGesture = Gesture.Pinch()
    .onStart(() => {
      savedScale.value = scale.value;
    })
    .onUpdate((event) => {
      const newScale = clamp(savedScale.value * event.scale, MIN_SCALE, MAX_SCALE);
      scale.value = newScale;
    })
    .onEnd(() => {
      savedScale.value = scale.value;
    });

  // Pan gesture (déplacement)
  const panGesture = Gesture.Pan()
    .onStart(() => {
      savedTranslateX.value = translateX.value;
      savedTranslateY.value = translateY.value;
    })
    .onUpdate((event) => {
      const limits = calculatePanLimits(scale.value);
      
      const newTranslateX = clamp(
        savedTranslateX.value + event.translationX,
        limits.minX,
        limits.maxX
      );
      const newTranslateY = clamp(
        savedTranslateY.value + event.translationY,
        limits.minY,
        limits.maxY
      );

      translateX.value = newTranslateX;
      translateY.value = newTranslateY;
    })
    .onEnd(() => {
      savedTranslateX.value = translateX.value;
      savedTranslateY.value = translateY.value;
    });

  // Combiner les gestes pour qu'ils fonctionnent simultanément
  const combinedGesture = Gesture.Simultaneous(pinchGesture, panGesture);

  // Style animé
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { scale: scale.value },
      ],
    };
  });
  const titleStyle = useAnimatedStyle(() => {
    return {
      opacity: interpolate(scale.value, [1.5, 1.75, 2], [1, 0.5, 0]), // disparaît progressivement
    };
  });
  
  return (
    <SafeAreaView style={styles.safeArea}>
      <GestureHandlerRootView style={styles.container}>
        {/* Titre en haut à gauche */}
        <Animated.Text style={[styles.title, titleStyle]}>
    Régions Viticoles Françaises
  </Animated.Text>


        <GestureDetector gesture={combinedGesture}>
          <Animated.View style={styles.container}>
            <Animated.View style={[styles.mapContainer, animatedStyle]}>
            
            {/* Carte complète en fond */}
            <FranceMap width={BASE_W} height={BASE_H} />
  
            {/* Couches interactives par-dessus */}
            <Svg
              viewBox="0 0 1668 2388"
              width={BASE_W}
              height={BASE_H}
              style={StyleSheet.absoluteFill} // superpose sur la carte
            >
              <Path
                d="m 527.08333,1278.125 21.875,18.75 7.29167,17.7083 22.91667,13.5417 37.5,5.2083 3.125,14.5834 -1.04167,14.5833 14.58333,6.25 v 16.6667 l -17.70833,6.25 -7.29167,14.5833 -17.70833,20.8333 -28.125,-14.5833 -31.25,-20.8333 -18.75,-2.0834 7.29167,-7.2916 -8.33334,-18.75 12.5,-45.8334 z"
                fill="transparent"
                onPress={() => alert("Bordeaux")}
              />
              <Path
                 d="m 405.20833,1058.3333 58.33334,-39.5833 45.83333,-20.83333 21.875,-1.04167 27.08333,11.4583 30.20834,-3.125 13.54166,-8.3333 32.29167,22.9167 h 29.16667 l 17.70833,-23.95837 15.625,-25 9.375,-18.75 8.33333,2.08334 6.25,25 33.33334,-6.25 23.95833,-20.83334 35.41667,-20.83333 9.375,15.625 11.45833,7.29167 26.04167,1.04166 4.16666,3.125 -2.08333,15.625 -9.375,18.75 3.125,16.66667 11.45833,17.7083 8.33334,28.125 -3.125,21.875 1.04166,25 17.70834,22.9167 39.58333,11.4583 10.41667,11.4584 v 11.4583 20.8333 l 17.70833,7.2917 4.16667,33.3333 10.41666,53.125 -17.70833,10.4167 -45.83333,-9.375 -30.20834,3.125 -14.58333,8.3333 -33.33333,-9.375 -2.08334,-45.8333 8.33334,-39.5833 -48.95834,-32.2917 -57.29166,1.0417 -31.25,32.2916 -32.29167,18.75 -30.20833,-4.1666 -21.875,-55.2084 -7.29167,-54.1666 -28.125,-21.875 -25,34.375 8.33333,37.5 13.54167,25 -7.29167,6.25 H 556.25 L 542.70833,1175 518.75,1185.4167 l -10.41667,9.375 -42.70833,-42.7084 -18.75,-20.8333 -6.25,-15.625 12.5,-18.75 -13.54167,-18.75 -10.41666,-6.25 -34.375,-9.375 z"
                fill="transparent"
                onPress={() => alert("Loire")}
              />
              <Path
                d="m 1011.4583,1196.875 -14.5833,-8.3333 -7.29167,-6.25 -7.29166,11.4583 2.08333,20.8333 8.33333,12.5 4.16667,11.4584 -8.33333,6.25 L 1000,1250 v 14.5833 l 17.7083,15.625 12.5,-10.4166 6.25,-20.8334 v -10.4166 l 6.25,17.7083 9.375,6.25 9.375,-15.625 18.75,5.2083 5.2084,16.6667 18.75,-4.1667 -3.125,-25 -3.125,-27.0833 9.375,-19.7917 6.25,-7.2916 -19.7917,-7.2917 -27.0833,4.1667 -19.7917,-16.6667 h -7.2917 l -11.4583,17.7083 -3.125,15.625 z"
                fill="transparent"
                onPress={() => alert("Beaujolais")}
              />
              <Path
              d="m 1071.875,1113.5417 -9.375,-22.9167 21.875,-15.625 15.625,-15.625 10.4167,7.2917 2.0833,17.7083 8.3333,15.625 17.7084,11.4583 -4.1667,16.6667 -11.4583,22.9167 -2.0834,18.75 -14.5833,7.2916 -23.9583,-12.5 -9.375,9.375 -9.375,1.0417 -4.1667,-16.6667 18.75,-19.7916 1.0417,-13.5417 z"
                fill="transparent"
                onPress={() => alert("Jura")}
              />                
              <Path
                d="M 930.20833,845.83333 925,825 l 7.29167,-11.45833 10.41666,-2.08334 4.16667,-13.54166 19.79167,-5.20834 17.70833,12.5 21.875,18.75 23.9583,-6.25 7.2917,-8.33333 h 5.2083 l 17.7084,61.45833 -3.125,9.375 -14.5834,6.25 h -12.5 l -8.3333,18.75 -12.5,8.33334 -8.3333,-2.08334 10.4166,17.70834 13.5417,10.41666 3.125,17.70834 -19.7917,13.54166 -28.12497,6.25 L 962.5,971.875 947.91667,975 940.625,981.25 912.5,928.125 V 913.54167 L 919.79167,900 912.5,872.91667 l 18.75,-15.625 z"
                fill="transparent"
                onPress={() => alert("Champagne")}
              />
              <Path
                d="m 866.66667,1012.5 -5.20834,-22.91667 15.625,-23.95833 7.29167,-13.54167 -2.08333,-26.04166 L 886.45833,912.5 H 893.75 l 18.75,38.54167 19.79167,37.5 59.375,-3.125 20.83333,-6.25 8.3333,-6.25 h 8.3334 l 7.2916,14.58333 5.2084,18.75 27.0833,10.4167 9.375,19.7916 2.0833,20.8334 2.0834,7.2916 -22.9167,15.625 -5.2083,15.625 11.4583,16.6667 2.0833,19.7917 -4.1666,18.75 h -21.875 l -7.2917,2.0833 -15.625,28.125 -6.25,9.375 -8.3333,-6.25 -9.37503,-13.5417 -22.91667,11.4584 -6.25,2.0833 -13.54167,-2.0833 -1.04166,-20.8334 10.41666,-7.2916 -7.29166,-6.25 -21.875,-16.6667 -6.25,-14.5833 11.45833,-4.1667 13.54167,-2.0833 8.33333,-14.5834 4.16667,-31.25 -41.66667,-34.375 -25,-3.125 -12.5,3.125 z"
                fill="transparent"
                onPress={() => alert("Bourgogne")}
              />
              <Path
                d="m 1304.1667,843.75 -48.9584,13.54167 -22.9166,18.75 2.0833,15.625 5.2083,10.41666 4.1667,11.45834 -12.5,6.25 -15.625,3.125 -2.0833,8.33333 6.25,10.41667 -15.625,8.33333 -15.625,15.625 -6.25,18.75 12.5,16.6667 8.3333,16.6666 16.6667,22.9167 32.2916,7.2917 18.75,-14.5834 -3.125,-23.9583 -6.25,-33.33333 23.9584,-40.625 3.125,-35.41667 22.9166,-23.95833 9.375,-20.83334 z"
                fill="transparent"
                onPress={() => alert("Alsace")}
              />
              <Path
                d="m 1146.875,1197.9167 -8.3333,-15.625 -17.7084,10.4166 -11.4583,26.0417 3.125,56.25 6.25,12.5 20.8333,-26.0417 9.375,25 -6.25,30.2084 20.8334,6.25 21.875,-9.375 39.5833,-9.375 2.0833,-15.625 -21.875,-22.9167 2.0834,-20.8333 11.4583,-19.7917 -11.4583,-35.4167 -9.375,-8.3333 -23.9584,-9.375 z"
                fill="transparent"
                onPress={() => alert("Savoie")}
              />
              <Path
                d="m 1027.0833,1307.2917 9.375,-12.5 5.2084,3.125 14.5833,26.0416 17.7083,15.625 21.875,25 -6.25,22.9167 -23.9583,10.4167 14.5833,16.6666 17.7084,7.2917 -7.2917,22.9167 14.5833,29.1666 -3.125,14.5834 c 0,0 -30.2083,-9.375 -35.4166,-9.375 -5.2084,0 -33.3334,-17.7084 -33.3334,-17.7084 l -10.4166,1.0417 -16.6667,30.2083 9.375,20.8334 5.2083,20.8333 H 993.75 l -23.95833,-22.9167 -12.5,-32.2916 -35.41667,-26.0417 -7.29167,-6.25 25,-12.5 14.58334,2.0833 -5.20834,-19.7916 -8.33333,-10.4167 22.91667,3.125 41.66663,14.5833 15.625,-36.4583 16.6667,-15.625 4.1667,-27.0833 z"
                fill="transparent"
                onPress={() => alert("Rhône")}
              />
              <Path
                d="m 1028.125,1469.7917 22.9167,10.4166 37.5,22.9167 29.1666,-18.75 -5.2083,-17.7083 -1.0417,-20.8334 28.125,-7.2916 4.1667,26.0416 1.0417,13.5417 44.7916,3.125 3.125,-22.9167 L 1181.25,1425 l 19.7917,-13.5417 14.5833,18.75 46.875,17.7084 12.5,9.375 -11.4583,31.25 -35.4167,22.9166 -40.625,30.2084 6.25,20.8333 c 0,0 -23.9583,8.3333 -31.25,8.3333 -7.2917,0 -58.3333,-2.0833 -58.3333,-2.0833 l -55.2084,-29.1667 -14.5833,-1.0416 -14.5833,-36.4584 z"
                fill="transparent"
                onPress={() => alert("Provence")}
              />
              <Path
                d="m 1329.1667,1545.8333 25,-9.375 6.25,-26.0416 12.5,-11.4584 5.2083,43.75 -4.1667,15.625 12.5,47.9167 -14.5833,28.125 -4.1667,33.3333 -7.2916,25 -7.2917,-1.0416 -27.0833,-18.75 -16.6667,-41.6667 -10.4167,-55.2083 z"
                fill="transparent"
                onPress={() => alert("Corse")}
              />
              <Path
                d="m 964.58333,1516.6667 -14.58333,3.125 -8.33333,10.4166 c 0,0 -3.125,6.25 -7.29167,7.2917 -4.16667,1.0417 -21.875,7.2917 -21.875,7.2917 l -14.58333,18.75 -8.33334,21.875 -8.33333,29.1666 4.16667,12.5 3.125,14.5834 -13.54167,6.25 -12.5,1.0416 -14.58333,5.2084 c 0,0 -14.58334,1.0416 -18.75,1.0416 -4.16667,0 -35.41667,-6.25 -35.41667,-6.25 l -22.91667,-11.4583 15.625,-16.6667 13.54167,-9.375 16.66667,-2.0833 -6.25,-7.2917 h -15.625 l -1.04167,-8.3333 2.08333,-16.6667 -3.125,-12.5 -14.58333,-15.625 14.58333,-19.7916 c 0,0 13.54167,-7.2917 19.79167,-8.3334 6.25,-1.0416 23.95833,-4.1666 23.95833,-4.1666 l 4.16667,-9.375 4.16667,-16.6667 16.66666,11.4583 31.25,-27.0833 17.70834,-6.25 20.83333,3.125 18.75,10.4167 z"
                fill="transparent"
                onPress={() => alert("Languedoc-Roussillon")}
              />
              <Path
                d="m 903.125,1441.6667 -32.29167,-54.1667 -9.375,-34.375 -12.5,-3.125 -31.25,27.0833 -18.75,5.2084 V 1365.625 L 800,1348.9583 l -15.625,-8.3333 -15.625,13.5417 -16.66667,-5.2084 -12.5,11.4584 L 706.25,1393.75 h -37.5 l -37.5,5.2083 -17.70833,20.8334 -17.70834,14.5833 h -34.375 L 525,1406.25 l -13.54167,6.25 -1.04166,33.3333 -9.375,48.9584 -25,35.4166 2.08333,19.7917 16.66667,5.2083 3.125,22.9167 26.04166,6.25 c 0,0 16.66667,12.5 20.83334,13.5417 4.16666,1.0416 38.54166,10.4166 38.54166,10.4166 l 21.875,-3.125 7.29167,-53.125 14.58333,-40.625 -22.91666,-18.75 11.45833,-28.125 6.25,-13.5416 48.95833,1.0416 14.58334,-14.5833 15.625,5.2083 -3.125,36.4584 21.875,3.125 36.45833,-5.2084 15.625,23.9584 9.375,13.5416 27.08333,4.1667 22.91667,-22.9167 11.45833,-16.6666 27.08334,6.25 20.83333,-23.9584 z"
                fill="transparent"
                onPress={() => alert("Sud-Ouest")}
              />
            </Svg>
  
            </Animated.View>
          </Animated.View>
        </GestureDetector>
      </GestureHandlerRootView>
    </SafeAreaView>
  );
  
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#292929",
  },
  container: { 
    flex: 1, 
    backgroundColor: "#292929",
    justifyContent: "center",
    alignItems: "center",
  },
  mapContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    position: "absolute",
    top: 15,       // espace depuis le haut (status bar)
    left: 20,      // espace depuis le bord gauche
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff", // blanc pour contraste
    zIndex: 10,    // au-dessus de la carte
  },
});
