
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
    const v14 = {

        o(a12, a13) {
FuzzerInjectionPoint(9);
            return a12;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    return v14.o(f4, v9);
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v16 = f0();
FuzzerInjectionPoint(15);
f0(f0, v16, v16);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();