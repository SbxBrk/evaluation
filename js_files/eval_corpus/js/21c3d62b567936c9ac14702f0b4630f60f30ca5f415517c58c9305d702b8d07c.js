
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([4,-61572,9,1957989437,1073741824,128,-2]).pop;
FuzzerInjectionPoint(2);
try { v1.call(v1); } catch (e) {}
FuzzerInjectionPoint(3);