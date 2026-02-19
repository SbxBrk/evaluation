
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-4.0,1000000000000.0];
FuzzerInjectionPoint(2);
const v5 = { maxByteLength: 268435456 };
FuzzerInjectionPoint(3);
v1.__proto__ = Float32Array;
FuzzerInjectionPoint(4);
const v7 = new ArrayBuffer(129, v5);
FuzzerInjectionPoint(5);
const v8 = new Int16Array(v7);
FuzzerInjectionPoint(6);
v8.set(v1);
FuzzerInjectionPoint(7);