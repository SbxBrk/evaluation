
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float64Array(Float64Array, Float64Array);
FuzzerInjectionPoint(2);
const v3 = {};
FuzzerInjectionPoint(3);
v3.getPrototypeOf = v1;
FuzzerInjectionPoint(4);
const v5 = new Proxy(Int32Array, v3);
FuzzerInjectionPoint(5);
try { v5.bind(); } catch (e) {}
FuzzerInjectionPoint(6);