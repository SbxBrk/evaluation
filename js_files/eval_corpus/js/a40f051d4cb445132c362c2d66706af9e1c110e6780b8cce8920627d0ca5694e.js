
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array();
FuzzerInjectionPoint(2);
Reflect.construct(Float64Array, [1032703812]);
FuzzerInjectionPoint(3);
v2.buffer.transfer();
FuzzerInjectionPoint(4);