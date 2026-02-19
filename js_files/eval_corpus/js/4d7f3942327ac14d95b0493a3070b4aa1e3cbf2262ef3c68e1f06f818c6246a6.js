
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(2);
const v2 = {};
FuzzerInjectionPoint(3);
v2.getOwnPropertyDescriptor = v0;
FuzzerInjectionPoint(4);
const v4 = new Proxy(BigInt64Array, v2);
FuzzerInjectionPoint(5);
try { Object.keys(v4); } catch (e) {}
FuzzerInjectionPoint(6);