
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Proxy(Int32Array, {});
FuzzerInjectionPoint(2);
v3.__proto__ = v3;
FuzzerInjectionPoint(3);
const v4 = [Proxy,Proxy];
FuzzerInjectionPoint(4);
try { v4.concat(v3); } catch (e) {}
FuzzerInjectionPoint(5);