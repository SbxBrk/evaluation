
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(2);
v1[94] = Float32Array;
FuzzerInjectionPoint(3);
Object.defineProperty(v1, 82, { writable: true, enumerable: true, value: v1 });
FuzzerInjectionPoint(4);
v1.concat();
FuzzerInjectionPoint(5);