
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = new Proxy(F0, {});
FuzzerInjectionPoint(5);
const t4 = constructor();
FuzzerInjectionPoint(6);
t4.__proto__ = v4;
FuzzerInjectionPoint(7);
try {
FuzzerInjectionPoint(8);
    eval("sign");
FuzzerInjectionPoint(9);
} catch(e10) {
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);