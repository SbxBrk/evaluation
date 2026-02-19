
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array();
FuzzerInjectionPoint(2);
v2[79] = Uint8ClampedArray;
FuzzerInjectionPoint(3);
Object.defineProperty(v2, 82, { writable: true, enumerable: true, value: -4294967295 });
FuzzerInjectionPoint(4);
v2.length = 6;
FuzzerInjectionPoint(5);