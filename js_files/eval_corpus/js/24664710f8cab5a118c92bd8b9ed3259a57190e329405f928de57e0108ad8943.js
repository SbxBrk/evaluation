
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array();
FuzzerInjectionPoint(2);
v2.__proto__ = Uint32Array;
FuzzerInjectionPoint(3);
const v3 = [1073741824];
FuzzerInjectionPoint(4);
const v5 = [v2];
FuzzerInjectionPoint(5);
Reflect.apply(v3.includes, v2, v5);
FuzzerInjectionPoint(6);