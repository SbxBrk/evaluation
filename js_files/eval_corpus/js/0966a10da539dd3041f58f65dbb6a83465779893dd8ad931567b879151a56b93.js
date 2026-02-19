
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /gwa\nabc/vsgy;
FuzzerInjectionPoint(2);
const v4 = ({}).constructor.freeze(v0).flags;
FuzzerInjectionPoint(3);
try { v4.replace(v0); } catch (e) {}
FuzzerInjectionPoint(4);