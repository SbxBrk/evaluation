
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new SharedArrayBuffer(159, { maxByteLength: 536870889 });
FuzzerInjectionPoint(2);
Reflect.construct(Float64Array, [v6]).lastIndexOf(-2147483649);
FuzzerInjectionPoint(3);