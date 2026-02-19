
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
~(-11n ^ -11n);
FuzzerInjectionPoint(2);
const v5 = new Float64Array();
FuzzerInjectionPoint(3);
try { v5.slice(4096n); } catch (e) {}
FuzzerInjectionPoint(4);
const v10 = new Proxy(Int16Array, {});
FuzzerInjectionPoint(5);
v10.length;
FuzzerInjectionPoint(6);