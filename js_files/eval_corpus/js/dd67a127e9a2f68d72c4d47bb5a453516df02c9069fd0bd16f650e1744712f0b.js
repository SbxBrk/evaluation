
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array(122);
FuzzerInjectionPoint(2);
v3.push(Uint8Array);
FuzzerInjectionPoint(3);
Object.defineProperty(v3, 82, { writable: true, enumerable: true, value: v3 });
FuzzerInjectionPoint(4);
v3.concat(v3);
FuzzerInjectionPoint(5);