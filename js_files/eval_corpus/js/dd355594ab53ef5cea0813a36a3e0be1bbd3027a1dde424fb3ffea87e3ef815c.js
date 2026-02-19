
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.Float16Array;
FuzzerInjectionPoint(2);
const v7 = new SharedArrayBuffer(2162, { maxByteLength: 2162 });
FuzzerInjectionPoint(3);
const v8 = new Float64Array(v7);
FuzzerInjectionPoint(4);
v8[221] = v8;
FuzzerInjectionPoint(5);
v8.constructor = v1;
FuzzerInjectionPoint(6);
v8.slice();
FuzzerInjectionPoint(7);