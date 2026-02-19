
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new ArrayBuffer(257, { maxByteLength: 257 });
FuzzerInjectionPoint(2);
const v7 = new Int16Array(v6);
FuzzerInjectionPoint(3);
Object.defineProperty(v7, "constructor", { value: Uint8ClampedArray });
FuzzerInjectionPoint(4);
v7.slice();
FuzzerInjectionPoint(5);