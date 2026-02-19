
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array();
FuzzerInjectionPoint(2);
v2[121] = Int8Array;
FuzzerInjectionPoint(3);
Object.defineProperty(v2, 82, { writable: true, enumerable: true, value: v2 });
FuzzerInjectionPoint(4);
v2.pop();
FuzzerInjectionPoint(5);