
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v3 = new Proxy(v0, {});
FuzzerInjectionPoint(3);
Object.defineProperty(v3, 4, { enumerable: true, value: v3 });
FuzzerInjectionPoint(4);
v3.length = 1;
FuzzerInjectionPoint(5);