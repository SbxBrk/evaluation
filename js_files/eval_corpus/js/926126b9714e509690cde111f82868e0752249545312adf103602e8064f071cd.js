
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.Float16Array;
FuzzerInjectionPoint(2);
const v5 = new SharedArrayBuffer(21);
FuzzerInjectionPoint(3);
const v6 = new Int8Array(v5);
FuzzerInjectionPoint(4);
v6.constructor = v2;
FuzzerInjectionPoint(5);
v6.slice();
FuzzerInjectionPoint(6);