
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
v1.getOwnPropertyDescriptor = v1;
FuzzerInjectionPoint(3);
const v3 = new Proxy(Uint8ClampedArray, v1);
FuzzerInjectionPoint(4);
try { v3.bind(); } catch (e) {}
FuzzerInjectionPoint(5);