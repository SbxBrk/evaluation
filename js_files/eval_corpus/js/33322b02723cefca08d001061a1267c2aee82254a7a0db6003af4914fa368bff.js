
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = this.Float16Array;
FuzzerInjectionPoint(2);
const v6 = new SharedArrayBuffer(2162);
FuzzerInjectionPoint(3);
const v7 = new Float32Array(v6, v6, 10);
FuzzerInjectionPoint(4);
v7.constructor = v3;
FuzzerInjectionPoint(5);
v7.slice();
FuzzerInjectionPoint(6);