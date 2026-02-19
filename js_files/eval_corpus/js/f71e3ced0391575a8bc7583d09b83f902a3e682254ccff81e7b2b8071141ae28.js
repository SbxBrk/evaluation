
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigInt64Array();
FuzzerInjectionPoint(2);
let v2;
FuzzerInjectionPoint(3);
try { v2 = v1.fill(BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(4);
const v4 = new Date();
FuzzerInjectionPoint(5);
v4.setDate(v2);
FuzzerInjectionPoint(6);