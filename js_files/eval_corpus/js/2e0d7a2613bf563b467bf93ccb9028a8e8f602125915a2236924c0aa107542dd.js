
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v4 = 0;
FuzzerInjectionPoint(3);
    while (v4 < 3) {
FuzzerInjectionPoint(4);
        v4++;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    ("flags").indexOf(v4);
FuzzerInjectionPoint(7);
    return a2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v10 = f0();
FuzzerInjectionPoint(10);
const v11 = f0(v10, v10, v10);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0(v11, v10, v11);
FuzzerInjectionPoint(13);