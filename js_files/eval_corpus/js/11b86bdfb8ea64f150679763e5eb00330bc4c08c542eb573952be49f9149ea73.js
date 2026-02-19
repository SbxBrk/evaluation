
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 2;
FuzzerInjectionPoint(2);
({"prototype":v1,} = Promise);
FuzzerInjectionPoint(3);
Object.defineProperty(v1, "b", { writable: true, configurable: true, enumerable: true, value: Float32Array });
FuzzerInjectionPoint(4);