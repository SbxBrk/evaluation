
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-4.0,1000000000000.0];
FuzzerInjectionPoint(2);
const v6 = new ArrayBuffer(129, { maxByteLength: 268435456 });
FuzzerInjectionPoint(3);
v1[5] = 129;
FuzzerInjectionPoint(4);
const v7 = new Uint8ClampedArray(v6);
FuzzerInjectionPoint(5);
v7.set(v1);
FuzzerInjectionPoint(6);