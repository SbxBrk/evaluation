
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /W(?:ab)?/d.exec();
FuzzerInjectionPoint(2);
try { (512).toLocaleString(BigUint64Array, v1); } catch (e) {}
FuzzerInjectionPoint(3);