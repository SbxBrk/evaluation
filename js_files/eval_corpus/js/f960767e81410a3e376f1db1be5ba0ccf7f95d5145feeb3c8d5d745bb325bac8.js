
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = [536870912,4];
FuzzerInjectionPoint(3);
    const v6 = v5[7];
FuzzerInjectionPoint(4);
    const v7 = v6 - v6;
FuzzerInjectionPoint(5);
    3690 >> v5;
FuzzerInjectionPoint(6);
    v6 ** v7;
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v10 = f0(f0, f0, f0);
FuzzerInjectionPoint(10);
f0(v10, f0, v10);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);