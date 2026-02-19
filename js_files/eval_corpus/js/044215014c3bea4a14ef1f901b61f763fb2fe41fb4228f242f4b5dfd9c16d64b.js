
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = ("undefined").constructor;
FuzzerInjectionPoint(2);
Object.defineProperty(v3, "toString", { writable: true, enumerable: true, value: Date });
FuzzerInjectionPoint(3);
v3.fromCharCode(539).localeCompare(v3);
FuzzerInjectionPoint(4);