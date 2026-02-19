
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v4 = new Uint8ClampedArray([v0,v0]);
FuzzerInjectionPoint(3);
v4.constructor = Int8Array;
FuzzerInjectionPoint(4);
v4.slice();
FuzzerInjectionPoint(5);