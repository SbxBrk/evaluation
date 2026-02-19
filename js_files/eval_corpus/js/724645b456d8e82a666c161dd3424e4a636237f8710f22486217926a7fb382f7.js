
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v7 = {

        p(a2, a3) {
FuzzerInjectionPoint(4);
            const v4 = a3 <= a3;
FuzzerInjectionPoint(5);
            function f5(a6) {
FuzzerInjectionPoint(6);
                return a6;
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            f5.arguments = f5;
FuzzerInjectionPoint(9);
            return v4;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    v7["p"]("p", "p");
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v10 = f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(v10);
FuzzerInjectionPoint(18);
v10();