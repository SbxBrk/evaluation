
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-38612,268435456,-24080];
FuzzerInjectionPoint(2);
v1.__proto__ = Uint8ClampedArray;
FuzzerInjectionPoint(3);
const v6 = new SharedArrayBuffer(2018, { maxByteLength: 2018 });
FuzzerInjectionPoint(4);
const v8 = new Uint16Array(v6);
FuzzerInjectionPoint(5);
v8.set(v1);
FuzzerInjectionPoint(6);