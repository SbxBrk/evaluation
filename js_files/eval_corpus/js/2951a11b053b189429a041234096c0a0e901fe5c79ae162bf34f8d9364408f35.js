
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = new F0(F0, F0, F0, F0);
FuzzerInjectionPoint(5);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(6);
    eval();
FuzzerInjectionPoint(7);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(8);
        typeof v6;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f7;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f7();
FuzzerInjectionPoint(13);
f7(F0, f7, f7);
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(15);
f7();
FuzzerInjectionPoint(16);