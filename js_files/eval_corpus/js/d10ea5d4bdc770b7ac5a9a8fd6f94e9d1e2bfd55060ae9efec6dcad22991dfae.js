
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array();
FuzzerInjectionPoint(2);
v2.__proto__ = Uint32Array;
FuzzerInjectionPoint(3);
const v4 = [796];
FuzzerInjectionPoint(4);
Reflect.apply(v4.includes, v2, v4);
FuzzerInjectionPoint(5);