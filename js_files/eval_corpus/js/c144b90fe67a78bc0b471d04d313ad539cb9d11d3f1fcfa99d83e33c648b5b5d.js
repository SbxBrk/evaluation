
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(3485);
FuzzerInjectionPoint(2);
const v4 = [3485,3485];
FuzzerInjectionPoint(3);
Reflect.apply(v2.fill, v2, v4);
FuzzerInjectionPoint(4);