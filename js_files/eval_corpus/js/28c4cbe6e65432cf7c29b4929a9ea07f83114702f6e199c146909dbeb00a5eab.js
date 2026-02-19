
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1.0];
FuzzerInjectionPoint(2);
Array.fromAsync(Array, v0, Array, v0, Array).then(v0, Array);
FuzzerInjectionPoint(3);