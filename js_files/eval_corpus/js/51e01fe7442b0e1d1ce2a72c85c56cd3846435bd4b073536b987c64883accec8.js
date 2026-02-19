
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float64Array();
FuzzerInjectionPoint(2);
const t1 = v1.constructor;
FuzzerInjectionPoint(3);
const v5 = new t1(174);
FuzzerInjectionPoint(4);
const v10 = new ArrayBuffer(3233, { maxByteLength: 3233 });
FuzzerInjectionPoint(5);
const v11 = new Uint16Array(v10);
FuzzerInjectionPoint(6);
v11.set(v5);
FuzzerInjectionPoint(7);