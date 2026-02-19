
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8ClampedArray();
FuzzerInjectionPoint(2);
v1.__proto__ = Uint8ClampedArray;
FuzzerInjectionPoint(3);
const v2 = [1073741824];
FuzzerInjectionPoint(4);
const v4 = [Uint8ClampedArray,Uint8ClampedArray,Uint8ClampedArray,Uint8ClampedArray];
FuzzerInjectionPoint(5);
v4.push(v4);
FuzzerInjectionPoint(6);
Reflect.apply(v2.includes, v1, v4);
FuzzerInjectionPoint(7);