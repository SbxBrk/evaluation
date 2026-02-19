
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array();
FuzzerInjectionPoint(2);
Object.defineProperty(v3, 64, { value: Uint8ClampedArray });
FuzzerInjectionPoint(3);
v3.push(Uint8Array);
FuzzerInjectionPoint(4);
Object.defineProperty(v3, 82, { writable: true, enumerable: true, value: v3 });
FuzzerInjectionPoint(5);
v3.concat();
FuzzerInjectionPoint(6);