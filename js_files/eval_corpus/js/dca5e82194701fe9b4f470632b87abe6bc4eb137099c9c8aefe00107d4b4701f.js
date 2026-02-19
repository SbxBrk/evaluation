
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
        return a3;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v8 = f1();
FuzzerInjectionPoint(8);
    f1();
FuzzerInjectionPoint(9);
    return v8;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);