
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = {};
FuzzerInjectionPoint(5);
v3.has = Float64Array;
FuzzerInjectionPoint(6);
const v5 = new Proxy(F1, v3);
FuzzerInjectionPoint(7);
const t6 = constructor();
FuzzerInjectionPoint(8);
t6.__proto__ = v5;
FuzzerInjectionPoint(9);
try {
FuzzerInjectionPoint(10);
    eval("sign");
FuzzerInjectionPoint(11);
} catch(e11) {
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);