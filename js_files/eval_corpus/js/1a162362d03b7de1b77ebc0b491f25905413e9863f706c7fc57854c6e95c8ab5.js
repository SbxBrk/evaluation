
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(Float32Array);
FuzzerInjectionPoint(2);
Object.defineProperty(v2, "constructor", { enumerable: true, value: Int32Array });
FuzzerInjectionPoint(3);
v2.slice();
FuzzerInjectionPoint(4);