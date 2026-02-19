
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Reflect.construct(WeakRef, [Reflect], Uint8Array);
FuzzerInjectionPoint(2);