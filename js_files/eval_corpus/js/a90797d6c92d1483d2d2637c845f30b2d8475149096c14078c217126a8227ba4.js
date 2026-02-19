
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Object.seal(Int32Array);
FuzzerInjectionPoint(2);
const v3 = { ...Int32Array };
FuzzerInjectionPoint(3);