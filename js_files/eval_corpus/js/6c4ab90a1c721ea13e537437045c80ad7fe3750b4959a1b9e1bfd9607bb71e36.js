
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = "XMax";
FuzzerInjectionPoint(2);
const v6 = new SharedArrayBuffer(159, { maxByteLength: 536870889 });
FuzzerInjectionPoint(3);
v0++;
FuzzerInjectionPoint(4);
Reflect.construct(Float64Array, [v6]).includes(v0, 536870889);
FuzzerInjectionPoint(5);