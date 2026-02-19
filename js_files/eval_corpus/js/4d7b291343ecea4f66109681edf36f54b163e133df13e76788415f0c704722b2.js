
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f6() {
FuzzerInjectionPoint(5);
    let {"f":v7,...v8} = F0;
FuzzerInjectionPoint(6);
    return F0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f6();
FuzzerInjectionPoint(9);
f6();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(11);
f6();
FuzzerInjectionPoint(12);