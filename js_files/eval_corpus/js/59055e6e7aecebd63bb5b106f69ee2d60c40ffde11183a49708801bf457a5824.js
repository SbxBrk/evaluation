
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let i7 = 0, i8 = 10; i7 < i8;) {
FuzzerInjectionPoint(3);
        i8 /= -1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return f0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v14 = f0(f0, f0, f0);
FuzzerInjectionPoint(8);
f0(v14, f0, v14);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);