
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8ClampedArray();
FuzzerInjectionPoint(2);
const v4 = new Uint8Array(6);
FuzzerInjectionPoint(3);
v4.__proto__ = v1;
FuzzerInjectionPoint(4);
v4.slice();
FuzzerInjectionPoint(5);