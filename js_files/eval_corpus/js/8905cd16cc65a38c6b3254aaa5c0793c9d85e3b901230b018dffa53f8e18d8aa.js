
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array();
FuzzerInjectionPoint(2);
v2.__proto__ = Uint32Array;
FuzzerInjectionPoint(3);
const v5 = ([1073741824]).includes;
FuzzerInjectionPoint(4);
Reflect.apply(v5, v2, v5);
FuzzerInjectionPoint(5);