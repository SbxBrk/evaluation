
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = ([4n,"bigint","a","bigint",4294967296n]).flat("a");
FuzzerInjectionPoint(2);
v5.includes(4294967296n, v5);
FuzzerInjectionPoint(3);