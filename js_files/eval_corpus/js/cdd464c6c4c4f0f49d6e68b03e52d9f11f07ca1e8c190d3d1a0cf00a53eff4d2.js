
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Reflect.construct(Int8Array, [Uint8ClampedArray], Int32Array).slice();
FuzzerInjectionPoint(2);