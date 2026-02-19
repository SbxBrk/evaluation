
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint32Array();
FuzzerInjectionPoint(2);
v1.__proto__ = Uint32Array;
FuzzerInjectionPoint(3);
const v4 = ([1073741824]).includes;
FuzzerInjectionPoint(4);
Reflect.apply(v4, v1, v4);
FuzzerInjectionPoint(5);