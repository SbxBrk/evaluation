
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new BigInt64Array();
FuzzerInjectionPoint(2);
v3.__proto__ = Uint32Array;
FuzzerInjectionPoint(3);
const v6 = ([1073741824]).includes;
FuzzerInjectionPoint(4);
v6[0] = 1024;
FuzzerInjectionPoint(5);
Reflect.apply(v6, v3, v6);
FuzzerInjectionPoint(6);