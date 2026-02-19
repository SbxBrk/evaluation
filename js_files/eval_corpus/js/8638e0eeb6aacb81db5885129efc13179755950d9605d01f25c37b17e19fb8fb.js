
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    switch (256) {

        case 10:
FuzzerInjectionPoint(4);
            break;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return a4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v6 = f1(f1, f1, 256);
FuzzerInjectionPoint(9);
const v7 = f1(v6, v6, v6);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
f1(v7, 256, v7);