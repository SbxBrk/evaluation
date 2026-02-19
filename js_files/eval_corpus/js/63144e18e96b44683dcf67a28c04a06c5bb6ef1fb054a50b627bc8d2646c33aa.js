
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [536870887,4294967295];
FuzzerInjectionPoint(2);
const v2 = new Float64Array();
FuzzerInjectionPoint(3);
const t2 = v2.constructor;
FuzzerInjectionPoint(4);
const v4 = new t2(v0);
FuzzerInjectionPoint(5);
new Uint32Array(v4);
FuzzerInjectionPoint(6);