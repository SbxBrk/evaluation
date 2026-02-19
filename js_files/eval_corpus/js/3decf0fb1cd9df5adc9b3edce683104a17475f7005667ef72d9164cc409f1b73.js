
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(3);
        -(a1 || -43702);
FuzzerInjectionPoint(4);
        a1++;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return a1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v9 = f0();
FuzzerInjectionPoint(9);
const v10 = f0();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0(f0, v9, v10);
FuzzerInjectionPoint(12);