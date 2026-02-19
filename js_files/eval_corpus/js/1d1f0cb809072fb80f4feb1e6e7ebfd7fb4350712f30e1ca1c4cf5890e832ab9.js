
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.Float16Array;
FuzzerInjectionPoint(2);
const v6 = new ArrayBuffer(257, { maxByteLength: 257 });
FuzzerInjectionPoint(3);
const v8 = new Int32Array(v6);
FuzzerInjectionPoint(4);
Object.defineProperty(v8, "constructor", { value: v1 });
FuzzerInjectionPoint(5);
v8.slice();
FuzzerInjectionPoint(6);