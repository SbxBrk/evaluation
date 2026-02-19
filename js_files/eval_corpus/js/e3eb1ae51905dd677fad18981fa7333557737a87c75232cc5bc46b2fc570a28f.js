
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(5, { maxByteLength: 5 });
FuzzerInjectionPoint(2);
const v7 = new Float32Array(v5);
FuzzerInjectionPoint(3);
Object.defineProperty(v7, "constructor", { configurable: true, enumerable: true, value: Float64Array });
FuzzerInjectionPoint(4);
v7.slice();
FuzzerInjectionPoint(5);