
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let i7 = 0, i8 = 10; i7 < i8;) {
FuzzerInjectionPoint(3);
        function f14(a15, a16, a17) {
FuzzerInjectionPoint(4);
            return f0;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        i8 /= -1;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return a1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
const v19 = f0();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0(f0, f0, v19);
FuzzerInjectionPoint(14);