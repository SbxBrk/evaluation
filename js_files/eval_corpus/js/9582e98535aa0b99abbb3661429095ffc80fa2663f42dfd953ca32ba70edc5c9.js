
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = {};
FuzzerInjectionPoint(2);
let v3;
FuzzerInjectionPoint(3);
try { v3 = Map(v2); } catch (e) {}
FuzzerInjectionPoint(4);
([Map,Map,v3,-2.658970967102956]).join(v2);
FuzzerInjectionPoint(5);