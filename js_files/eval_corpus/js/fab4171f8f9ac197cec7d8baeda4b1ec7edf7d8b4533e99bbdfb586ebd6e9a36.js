
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v2 = [f0,f0,f0];
FuzzerInjectionPoint(4);
const v5 = new Proxy(v2, { defineProperty: f0 });
FuzzerInjectionPoint(5);
try { v5.push(); } catch (e) {}
FuzzerInjectionPoint(6);