
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint16Array(268435439);
FuzzerInjectionPoint(2);
const v5 = new Int16Array(1401);
FuzzerInjectionPoint(3);
try { BigInt.asIntN(Int16Array, v5); } catch (e) {}
FuzzerInjectionPoint(4);