
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    return 1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Set.toString = f2;
FuzzerInjectionPoint(5);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(6);
    a6++;
FuzzerInjectionPoint(7);
    const v13 = {

        [Set](a11, a12) {
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    const v14 = v13[4];
FuzzerInjectionPoint(12);
    const v15 = v13[4];
FuzzerInjectionPoint(13);
    v15 | v15;
FuzzerInjectionPoint(14);
    return v14;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f5();
FuzzerInjectionPoint(17);
f5();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(19);
f5();