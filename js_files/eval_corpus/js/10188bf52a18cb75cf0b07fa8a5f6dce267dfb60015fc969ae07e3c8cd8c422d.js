
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float32Array(Float32Array, Float32Array, Float32Array);
FuzzerInjectionPoint(2);
const v4 = new Uint8ClampedArray(11);
FuzzerInjectionPoint(3);
v4.__proto__ = v1;
FuzzerInjectionPoint(4);
v4.slice();
FuzzerInjectionPoint(5);