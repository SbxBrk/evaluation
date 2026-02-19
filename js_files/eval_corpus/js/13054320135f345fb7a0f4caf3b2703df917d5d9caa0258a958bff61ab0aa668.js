
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(1000);
FuzzerInjectionPoint(2);
const v6 = constructor().Intl.Segmenter;
FuzzerInjectionPoint(3);
const v7 = new v6(1000, v6, Uint8Array, Uint8Array);
FuzzerInjectionPoint(4);
const v8 = v7.segment(v2);
FuzzerInjectionPoint(5);
v8.containing(v7, v2, v8.containing(1000), 1000, Uint8Array);
FuzzerInjectionPoint(6);