
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
f0.getPrototypeOf = f0;
FuzzerInjectionPoint(4);
const v3 = new Proxy(Proxy, { __proto__: f0 });
FuzzerInjectionPoint(5);
try { v3.bind(); } catch (e) {}
FuzzerInjectionPoint(6);