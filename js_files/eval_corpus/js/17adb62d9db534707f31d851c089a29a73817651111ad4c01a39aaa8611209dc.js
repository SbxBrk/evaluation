
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(3);
        return a6 >>> a6;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v10 = f5(a3);
FuzzerInjectionPoint(6);
    const v11 = f5();
FuzzerInjectionPoint(7);
    const v16 = {

        o(a13, a14) {
FuzzerInjectionPoint(9);
            a14 >> a14;
FuzzerInjectionPoint(10);
            return this;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    v16.o(v10, v11, f1, f1, v10);
FuzzerInjectionPoint(14);
    return Int8Array;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v18 = f1(Int8Array, Int8Array);
FuzzerInjectionPoint(17);
const v19 = f1();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(19);
f1(v18, v18, v19);