
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v3 = new Uint8Array(v0, Uint32Array, v0);
FuzzerInjectionPoint(3);
v3.__proto__ = Uint32Array;
FuzzerInjectionPoint(4);
const v6 = ([1073741824]).includes;
FuzzerInjectionPoint(5);
Object.defineProperty(v6, 0, { configurable: true, value: v0 });
FuzzerInjectionPoint(6);
Reflect.apply(v6, v3, v6);
FuzzerInjectionPoint(7);