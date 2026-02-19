
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new ArrayBuffer();
FuzzerInjectionPoint(2);
try { new Int16Array(v2, 9007199254740991); } catch (e) {}
FuzzerInjectionPoint(3);