
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        return a5 ^ a5;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    let v9 = f4();
FuzzerInjectionPoint(6);
    v9++;
FuzzerInjectionPoint(7);
    const v15 = {

        o(a12, a13) {
FuzzerInjectionPoint(9);
            a13 != a13;
FuzzerInjectionPoint(10);
            return a13;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    v15.o();
FuzzerInjectionPoint(14);
    return v15.o(f4, v9);
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0(f0, f0, f0);
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();