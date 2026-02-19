
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new SharedArrayBuffer(1182);
FuzzerInjectionPoint(2);
const v5 = new Uint16Array(v3);
FuzzerInjectionPoint(3);
const v6 = new Float64Array();
FuzzerInjectionPoint(4);
const t3 = v6.constructor;
FuzzerInjectionPoint(5);
new t3(v5);
FuzzerInjectionPoint(6);