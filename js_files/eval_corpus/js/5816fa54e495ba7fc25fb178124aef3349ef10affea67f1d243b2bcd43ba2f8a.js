
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4294967296,-3,-65535,48375,1588202802,-1,-5313];
FuzzerInjectionPoint(2);
const v2 = constructor();
FuzzerInjectionPoint(3);
const v3 = v2.Intl;
FuzzerInjectionPoint(4);
const v4 = v3.DateTimeFormat;
FuzzerInjectionPoint(5);
const v5 = v4(v3, v4, v3, v2, v4);
FuzzerInjectionPoint(6);
try { v0.map(v4, v5); } catch (e) {}
FuzzerInjectionPoint(7);