
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(9, { maxByteLength: 2649272740 });
FuzzerInjectionPoint(2);
const v6 = this.Float16Array;
FuzzerInjectionPoint(3);
const v8 = new Uint8ClampedArray(v4);
FuzzerInjectionPoint(4);
v8.constructor = v6;
FuzzerInjectionPoint(5);
v8.slice();
FuzzerInjectionPoint(6);