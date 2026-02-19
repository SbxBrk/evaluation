
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v5 = 16n * 16n;
FuzzerInjectionPoint(3);
    v5++;
FuzzerInjectionPoint(4);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return a3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0(f0, f0, f0);
FuzzerInjectionPoint(9);
const v9 = f0();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0(v9, v9, v9);
FuzzerInjectionPoint(12);