
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = new BigUint64Array();
FuzzerInjectionPoint(3);
    function f3() {
FuzzerInjectionPoint(4);
        const v4 = v2.length;
FuzzerInjectionPoint(5);
        const v5 = !v4;
FuzzerInjectionPoint(6);
        v5 || v5;
FuzzerInjectionPoint(7);
        return v4;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f3();
FuzzerInjectionPoint(10);
    f3();
FuzzerInjectionPoint(11);
    return BigUint64Array;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);