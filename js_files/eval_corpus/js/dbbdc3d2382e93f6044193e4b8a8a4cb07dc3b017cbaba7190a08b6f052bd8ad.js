
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Uint32Array.toISOString = 459;
FuzzerInjectionPoint(2);
const v3 = new Date();
FuzzerInjectionPoint(3);
const v5 = v3.toJSON.bind(Uint32Array);
FuzzerInjectionPoint(4);
try { v5(Date, Date, v5, 459); } catch (e) {}
FuzzerInjectionPoint(5);