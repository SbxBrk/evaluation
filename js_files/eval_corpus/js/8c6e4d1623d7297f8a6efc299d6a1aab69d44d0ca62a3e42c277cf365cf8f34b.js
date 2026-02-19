
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = new Proxy(F0, Proxy);
FuzzerInjectionPoint(5);
v4.prototype = v4;
FuzzerInjectionPoint(6);
new v4(v4, v4);
FuzzerInjectionPoint(7);