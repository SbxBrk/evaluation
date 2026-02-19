
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [Int32Array,Int32Array];
FuzzerInjectionPoint(2);
const v4 = {};
FuzzerInjectionPoint(3);
v4[1] = undefined;
FuzzerInjectionPoint(4);
v4[0] = Int32Array;
FuzzerInjectionPoint(5);
v4.length = 6;
FuzzerInjectionPoint(6);
Reflect.preventExtensions(v4);
FuzzerInjectionPoint(7);
const v7 = [];
FuzzerInjectionPoint(8);
Reflect.apply(v2.includes, v4, v7);
FuzzerInjectionPoint(9);