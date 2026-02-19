
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = a2 || -43702;
FuzzerInjectionPoint(3);
    const v7 = -v6;
FuzzerInjectionPoint(4);
    switch (v6) {

        case -43702:
FuzzerInjectionPoint(6);
            a3 * 0;
FuzzerInjectionPoint(7);
            break;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    v7 - v7;
FuzzerInjectionPoint(10);
    return a4;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v10 = f1(0, 0, f1);
FuzzerInjectionPoint(13);
const v11 = f1();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
f1(v10, f1, v11);