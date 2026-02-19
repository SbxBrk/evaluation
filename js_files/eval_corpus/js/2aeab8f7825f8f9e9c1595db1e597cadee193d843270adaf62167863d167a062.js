
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [Int32Array];
FuzzerInjectionPoint(2);
const v3 = {};
FuzzerInjectionPoint(3);
v3[0] = Int32Array;
FuzzerInjectionPoint(4);
v3.length = 6;
FuzzerInjectionPoint(5);
Reflect.preventExtensions(v3);
FuzzerInjectionPoint(6);
const v6 = [];
FuzzerInjectionPoint(7);
Reflect.apply(v1.includes, v3, v6);
FuzzerInjectionPoint(8);