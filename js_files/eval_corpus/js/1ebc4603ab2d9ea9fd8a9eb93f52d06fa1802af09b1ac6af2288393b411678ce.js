
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = (13n).constructor;
FuzzerInjectionPoint(2);
try { v2.asIntN(-536870912); } catch (e) {}
FuzzerInjectionPoint(3);