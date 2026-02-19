
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-2.220446049250313e-16,2.9837955332895643,-2.2250738585072014e-308];
FuzzerInjectionPoint(2);
v2.fill();
FuzzerInjectionPoint(3);
const v5 = new BigInt64Array(128);
FuzzerInjectionPoint(4);
Object.defineProperty(v5, 10, { writable: true, configurable: true, enumerable: true, value: v2.join(1073741825) });
FuzzerInjectionPoint(5);
const v8 = v5["sort"]();
FuzzerInjectionPoint(6);
v8.reverse();
FuzzerInjectionPoint(7);
v8.toSorted();
FuzzerInjectionPoint(8);