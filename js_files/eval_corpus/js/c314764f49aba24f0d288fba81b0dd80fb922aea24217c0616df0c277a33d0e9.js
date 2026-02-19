
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = String.fromCodePoint(65536);
FuzzerInjectionPoint(2);
const v4 = constructor.caller;
FuzzerInjectionPoint(3);
JSON.stringify({ type: "", [v2]: v4 });
FuzzerInjectionPoint(4);