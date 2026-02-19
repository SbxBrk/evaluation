
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array();
FuzzerInjectionPoint(2);
v2.__proto__ = Uint32Array;
FuzzerInjectionPoint(3);
const v3 = [1073741824];
FuzzerInjectionPoint(4);
const v5 = v3.includes;
FuzzerInjectionPoint(5);
v5[0] = v3;
FuzzerInjectionPoint(6);
Reflect.apply(v5, v2, v5);
FuzzerInjectionPoint(7);