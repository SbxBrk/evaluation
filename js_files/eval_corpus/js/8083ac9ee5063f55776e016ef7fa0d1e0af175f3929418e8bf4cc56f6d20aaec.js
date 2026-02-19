
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [536870888,-12,-4294967296];
FuzzerInjectionPoint(2);
v2["10"] >>>= undefined;
FuzzerInjectionPoint(3);
const v5 = new Uint32Array(3127);
FuzzerInjectionPoint(4);
v5.set(v2);
FuzzerInjectionPoint(5);