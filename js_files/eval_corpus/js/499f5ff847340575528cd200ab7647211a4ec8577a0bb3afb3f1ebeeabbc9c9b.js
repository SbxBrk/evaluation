
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1000,512,9,-15919,1402649684,0];
FuzzerInjectionPoint(2);
const v2 = {};
FuzzerInjectionPoint(3);
v2.getPrototypeOf = v0;
FuzzerInjectionPoint(4);
const v4 = new Proxy(Array, v2);
FuzzerInjectionPoint(5);
try { v4.__lookupGetter__(); } catch (e) {}
FuzzerInjectionPoint(6);