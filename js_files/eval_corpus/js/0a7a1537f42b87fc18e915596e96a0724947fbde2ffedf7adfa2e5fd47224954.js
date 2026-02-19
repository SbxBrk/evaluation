
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new SharedArrayBuffer();
FuzzerInjectionPoint(2);
const v3 = v2.constructor;
FuzzerInjectionPoint(3);
try { new v3(-9.739642386305e+307); } catch (e) {}
FuzzerInjectionPoint(4);