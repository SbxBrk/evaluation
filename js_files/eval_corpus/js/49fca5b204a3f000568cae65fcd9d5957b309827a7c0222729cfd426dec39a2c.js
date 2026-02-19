
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = {};
FuzzerInjectionPoint(2);
Object.defineProperty(v2, "getPrototypeOf", { configurable: true, enumerable: true, value: Float64Array });
FuzzerInjectionPoint(3);
const v4 = new Proxy(Uint8ClampedArray, v2);
FuzzerInjectionPoint(4);
try { v4.bind(); } catch (e) {}
FuzzerInjectionPoint(5);