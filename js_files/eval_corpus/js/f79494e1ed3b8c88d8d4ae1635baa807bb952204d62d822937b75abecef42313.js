
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.Float16Array;
FuzzerInjectionPoint(2);
const v5 = new SharedArrayBuffer(21);
FuzzerInjectionPoint(3);
const v6 = new Uint8ClampedArray(v5);
FuzzerInjectionPoint(4);
v6.constructor = v1;
FuzzerInjectionPoint(5);
v6.slice();
FuzzerInjectionPoint(6);