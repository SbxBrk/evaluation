
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = BigInt64Array.g;
FuzzerInjectionPoint(2);
try { new v3(BigInt64Array, ..."e", Float64Array); } catch (e) {}
FuzzerInjectionPoint(3);
("129")["normalize"]();
FuzzerInjectionPoint(4);