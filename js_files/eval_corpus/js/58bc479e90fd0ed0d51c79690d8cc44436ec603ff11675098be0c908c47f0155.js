
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    class C2 {

    }
FuzzerInjectionPoint(4);
    for (const v3 in C2) {
FuzzerInjectionPoint(5);
        C2[v3] /= 4096;
FuzzerInjectionPoint(6);
        const v5 = BigUint64Array();
FuzzerInjectionPoint(7);
        function f6(a7, a8, a9) {
FuzzerInjectionPoint(8);
            v5[185];
FuzzerInjectionPoint(9);
            return a8;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return 4096;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(17);
f1();