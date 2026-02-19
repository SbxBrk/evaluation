
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int32Array(Uint32Array);
FuzzerInjectionPoint(2);
Object.defineProperty(v3, "constructor", { value: Uint8ClampedArray });
FuzzerInjectionPoint(3);
v3.slice();
FuzzerInjectionPoint(4);