
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [1964];
FuzzerInjectionPoint(2);
const v6 = JSON.stringify({ type: "", ...v1 });
FuzzerInjectionPoint(3);
new Uint8ClampedArray(536870887);
FuzzerInjectionPoint(4);
JSON.parse(v6);
FuzzerInjectionPoint(5);