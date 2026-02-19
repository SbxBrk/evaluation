
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint16Array(549734936);
FuzzerInjectionPoint(2);
try { JSON.rawJSON(JSON); } catch (e) {}
FuzzerInjectionPoint(3);