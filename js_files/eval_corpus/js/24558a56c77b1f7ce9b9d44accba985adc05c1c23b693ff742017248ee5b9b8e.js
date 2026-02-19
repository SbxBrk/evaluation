
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = JSON.stringify({ type: "" });
FuzzerInjectionPoint(2);
new Uint8ClampedArray(536870887);
FuzzerInjectionPoint(3);
JSON.parse(v4);
FuzzerInjectionPoint(4);