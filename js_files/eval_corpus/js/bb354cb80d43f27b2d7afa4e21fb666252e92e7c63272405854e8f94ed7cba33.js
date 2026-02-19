
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return g();
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = [f0,f0,f0,f0];
FuzzerInjectionPoint(5);
const v7 = new Proxy(v4, { defineProperty: f0 });
FuzzerInjectionPoint(6);
try { v7.push(); } catch (e) {}
FuzzerInjectionPoint(7);