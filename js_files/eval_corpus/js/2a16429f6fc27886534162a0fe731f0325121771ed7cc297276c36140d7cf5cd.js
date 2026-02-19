
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([]).toLocaleString();
FuzzerInjectionPoint(2);
JSON.stringify({ type: v1 });
FuzzerInjectionPoint(3);