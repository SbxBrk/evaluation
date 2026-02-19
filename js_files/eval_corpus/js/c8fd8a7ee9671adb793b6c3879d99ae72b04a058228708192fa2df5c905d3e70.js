
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = "XMax";
FuzzerInjectionPoint(2);
const v5 = new SharedArrayBuffer(159);
FuzzerInjectionPoint(3);
Reflect.construct(Float64Array, [v5,v1++,"2"]).includes(v1);
FuzzerInjectionPoint(4);