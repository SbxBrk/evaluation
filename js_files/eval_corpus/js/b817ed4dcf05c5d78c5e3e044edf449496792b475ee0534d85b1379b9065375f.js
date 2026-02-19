
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v3 = new Int16Array(7);
FuzzerInjectionPoint(3);
    const v4 = v3[6];
FuzzerInjectionPoint(4);
    function f5() {
FuzzerInjectionPoint(5);
        try { BigInt(); } catch (e) {}
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f5.call();
FuzzerInjectionPoint(8);
    e = v4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);