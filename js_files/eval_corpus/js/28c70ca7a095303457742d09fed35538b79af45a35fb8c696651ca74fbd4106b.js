
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int8Array();
FuzzerInjectionPoint(2);
const v2 = v1.constructor;
FuzzerInjectionPoint(3);
const v4 = this.Float16Array;
FuzzerInjectionPoint(4);
const v9 = new SharedArrayBuffer(2162, { maxByteLength: 2162 });
FuzzerInjectionPoint(5);
const v10 = new v2(v9);
FuzzerInjectionPoint(6);
v10.constructor = v4;
FuzzerInjectionPoint(7);
v10.slice();
FuzzerInjectionPoint(8);