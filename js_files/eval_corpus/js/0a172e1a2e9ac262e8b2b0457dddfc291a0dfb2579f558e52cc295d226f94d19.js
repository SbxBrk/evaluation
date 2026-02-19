
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float64Array([-9223372036854775807,2147483649,8241,-1134985835,8,2483,10,3]);
FuzzerInjectionPoint(2);
const v8 = new SharedArrayBuffer(125, { maxByteLength: 125 });
FuzzerInjectionPoint(3);
const v9 = new Uint32Array(v8);
FuzzerInjectionPoint(4);
v9.set(v3);
FuzzerInjectionPoint(5);