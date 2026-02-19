
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array();
FuzzerInjectionPoint(2);
v2.__proto__ = Uint8ClampedArray;
FuzzerInjectionPoint(3);
const v3 = [1073741824];
FuzzerInjectionPoint(4);
const v5 = [];
FuzzerInjectionPoint(5);
Reflect.apply(v3.includes, v2, v5);
FuzzerInjectionPoint(6);