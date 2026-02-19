
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([536870912,4]).flat();
FuzzerInjectionPoint(2);
const v3 = new Uint8ClampedArray(v1, v1, Uint8ClampedArray);
FuzzerInjectionPoint(3);
const t2 = v3.constructor;
FuzzerInjectionPoint(4);
new t2(v1);
FuzzerInjectionPoint(5);