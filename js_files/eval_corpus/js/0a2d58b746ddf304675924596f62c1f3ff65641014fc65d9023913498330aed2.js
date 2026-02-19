
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {
FuzzerInjectionPoint(2);
    return { f: a5 };
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v7 = f3(12, -18201122);
FuzzerInjectionPoint(5);
Object.seal(v7);
FuzzerInjectionPoint(6);
f3(12, -9223372036854775807);
FuzzerInjectionPoint(7);
function F11(a13, a14, a15) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    a13.f;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new F11(v7);
FuzzerInjectionPoint(12);