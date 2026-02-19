
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        const v7 = ("n")[Symbol.iterator];
FuzzerInjectionPoint(4);
        try { v7(); } catch (e) {}
FuzzerInjectionPoint(5);
        return a2;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f4();
FuzzerInjectionPoint(8);
    const v10 = f4();
FuzzerInjectionPoint(9);
    %OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(10);
    f4();
FuzzerInjectionPoint(11);
    return v10;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1(f1, "n");
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);