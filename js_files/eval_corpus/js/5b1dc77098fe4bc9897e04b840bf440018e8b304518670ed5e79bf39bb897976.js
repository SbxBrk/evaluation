
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.Float16Array;
FuzzerInjectionPoint(2);
const v4 = new Float64Array(SharedArrayBuffer);
FuzzerInjectionPoint(3);
v4.constructor = v1;
FuzzerInjectionPoint(4);
v4.slice();
FuzzerInjectionPoint(5);