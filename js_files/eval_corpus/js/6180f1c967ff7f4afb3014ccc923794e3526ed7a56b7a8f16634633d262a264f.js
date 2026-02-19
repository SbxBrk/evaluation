
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = [a1,a1,a1,a1,a1];
FuzzerInjectionPoint(3);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(4);
        try { v4.some(v5); } catch (e) {}
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return a3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v7 = f0();
FuzzerInjectionPoint(9);
const v8 = f0(v7, v7, v7);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0(v8, v8, v7);
FuzzerInjectionPoint(12);