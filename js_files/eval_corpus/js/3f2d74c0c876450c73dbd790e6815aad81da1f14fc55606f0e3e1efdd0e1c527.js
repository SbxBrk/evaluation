
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(2);
const v2 = {};
FuzzerInjectionPoint(3);
v2.has = Uint8Array;
FuzzerInjectionPoint(4);
const v4 = new Proxy(v1, v2);
FuzzerInjectionPoint(5);
const v5 = { __proto__: v4 };
FuzzerInjectionPoint(6);
try { v5.lastIndexOf(); } catch (e) {}
FuzzerInjectionPoint(7);