
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Proxy.revocable(Uint8Array, Uint32Array);
FuzzerInjectionPoint(2);
v3.revoke(Uint8Array);
FuzzerInjectionPoint(3);
const v5 = v3.proxy;
FuzzerInjectionPoint(4);
const v9 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(5);
try { v9.apply(v5); } catch (e) {}
FuzzerInjectionPoint(6);