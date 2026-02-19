
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    arguments[0];
FuzzerInjectionPoint(3);
    function* f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(4);
        return arguments;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v9 = [-9223372036854775807,9007199254740990];
FuzzerInjectionPoint(7);
    const v11 = 64 !== 64;
FuzzerInjectionPoint(8);
    const v19 = {

        p(a13, a14) {
FuzzerInjectionPoint(10);
            try { this(v9); } catch (e) {}
FuzzerInjectionPoint(11);
            a14[0][0].small();
FuzzerInjectionPoint(12);
            return v11;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    try { v19.p(); } catch (e) {}
FuzzerInjectionPoint(16);
    f4(f0, v19["p"]("p", "p"), a1, f0);
FuzzerInjectionPoint(17);
    return v19;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v24 = f0(f0);
FuzzerInjectionPoint(20);
f0(f0);
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(22);
f0(v24);