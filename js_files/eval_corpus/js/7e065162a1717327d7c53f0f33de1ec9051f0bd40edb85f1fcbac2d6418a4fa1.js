
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(2);
const v3 = Int32Array.constructor;
FuzzerInjectionPoint(3);
try { v3(v0, -2147483649); } catch (e) {}
FuzzerInjectionPoint(4);