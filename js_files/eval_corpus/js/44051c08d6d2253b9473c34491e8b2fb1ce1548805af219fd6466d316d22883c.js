
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
        const v6 = Symbol.match;
FuzzerInjectionPoint(4);
        v6 == v6;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f1.e = f1;
FuzzerInjectionPoint(7);
    f1();
FuzzerInjectionPoint(8);
    268435456 % 268435456;
FuzzerInjectionPoint(9);
    return {};
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
const v17 = f0();
FuzzerInjectionPoint(13);
v17.c = v17;
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);