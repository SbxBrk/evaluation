
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        const v8 = { ...f4 };
FuzzerInjectionPoint(4);
        return a3;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v9 = f4.call(a2);
FuzzerInjectionPoint(7);
    function f10(a11) {
FuzzerInjectionPoint(8);
        return v9;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f10.g = f10;
FuzzerInjectionPoint(11);
    f10();
FuzzerInjectionPoint(12);
    const v16 = {

        [a1](a14, a15) {
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    return a1;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v17 = f0(f0, f0, f0);
FuzzerInjectionPoint(19);
const v18 = f0();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(21);
f0(v17, v18, v18);