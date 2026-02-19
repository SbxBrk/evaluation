
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(2);
v2[46] = BigUint64Array;
FuzzerInjectionPoint(3);
v2[94] = Float32Array;
FuzzerInjectionPoint(4);
Object.defineProperty(v2, 82, { writable: true, enumerable: true, value: v2 });
FuzzerInjectionPoint(5);
v2.concat();
FuzzerInjectionPoint(6);