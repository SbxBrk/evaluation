
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ([4,-61572,9,1957989437,1073741824,128,-2]).__defineSetter__;
FuzzerInjectionPoint(2);
try { v2.call(null); } catch (e) {}
FuzzerInjectionPoint(3);