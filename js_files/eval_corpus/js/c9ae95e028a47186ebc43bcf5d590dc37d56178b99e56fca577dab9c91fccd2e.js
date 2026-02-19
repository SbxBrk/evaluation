
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(6);
FuzzerInjectionPoint(2);
const v8 = new SharedArrayBuffer(159, { maxByteLength: 536870889 });
FuzzerInjectionPoint(3);
Reflect.construct(Float64Array, [v8]).set(v2);
FuzzerInjectionPoint(4);