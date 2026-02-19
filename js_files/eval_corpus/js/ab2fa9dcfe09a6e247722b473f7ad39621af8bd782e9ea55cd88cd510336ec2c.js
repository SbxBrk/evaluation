
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
const v3 = new Proxy(Int32Array, v1);
FuzzerInjectionPoint(3);
v3.__proto__ = v3;
FuzzerInjectionPoint(4);
const v4 = [v1];
FuzzerInjectionPoint(5);
try { v4.isPrototypeOf(v3); } catch (e) {}
FuzzerInjectionPoint(6);