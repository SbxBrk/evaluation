
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([4,-61572,9,1957989437,1073741824,128,-2]).flat();
FuzzerInjectionPoint(2);
const v3 = new Uint16Array();
FuzzerInjectionPoint(3);
const t2 = v3.constructor;
FuzzerInjectionPoint(4);
new t2(v1);
FuzzerInjectionPoint(5);