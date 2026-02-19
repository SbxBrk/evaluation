
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Uint8ClampedArray.style = Uint8ClampedArray;
FuzzerInjectionPoint(2);
const v5 = constructor().Intl.DisplayNames;
FuzzerInjectionPoint(3);
try { new v5(-1n, Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(4);