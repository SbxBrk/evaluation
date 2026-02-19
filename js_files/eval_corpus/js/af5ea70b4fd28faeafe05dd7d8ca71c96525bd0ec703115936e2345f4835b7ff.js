
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    a1--;
FuzzerInjectionPoint(3);
    const v6 = a1 | (a1 !== a1);
FuzzerInjectionPoint(4);
    a1 ^ a1;
FuzzerInjectionPoint(5);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    v6.c = {};
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v10 = f0();
FuzzerInjectionPoint(11);
f0(f0);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0(v10, v10, f0);
FuzzerInjectionPoint(14);