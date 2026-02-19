
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = this.Float16Array;
FuzzerInjectionPoint(2);
const v4 = new Uint32Array(4);
FuzzerInjectionPoint(3);
v4.constructor = v3;
FuzzerInjectionPoint(4);
v4.slice();
FuzzerInjectionPoint(5);