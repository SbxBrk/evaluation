
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = JSON.stringify(JSON);
FuzzerInjectionPoint(2);
Object.defineProperty(Array, v1, { enumerable: true, get: Array });
FuzzerInjectionPoint(3);
try { ("g").localeCompare("38559", v1); } catch (e) {}
FuzzerInjectionPoint(4);