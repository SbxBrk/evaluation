
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [16,-9007199254740991,268435440,-43214,1751605062];
FuzzerInjectionPoint(2);
v1[1073741825] = -576n;
FuzzerInjectionPoint(3);
try { BigUint64Array.from(v1); } catch (e) {}
FuzzerInjectionPoint(4);