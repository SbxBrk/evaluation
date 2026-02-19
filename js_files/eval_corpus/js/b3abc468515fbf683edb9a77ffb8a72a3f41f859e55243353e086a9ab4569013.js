
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(3916);
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    const v7 = v2[185];
FuzzerInjectionPoint(4);
    const v8 = {};
FuzzerInjectionPoint(5);
    const v9 = v7 ^ v7;
FuzzerInjectionPoint(6);
    ~v7;
FuzzerInjectionPoint(7);
    function f11(a12, a13, a14) {
FuzzerInjectionPoint(8);
        return { ...f11 };
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f11.bind;
FuzzerInjectionPoint(11);
    const v17 = a6 ?? v9;
FuzzerInjectionPoint(12);
    v17 ?? v17;
FuzzerInjectionPoint(13);
    const v22 = {

        [a4](a20, a21) {
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    return v22;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f3(3916, f3, BigUint64Array);
FuzzerInjectionPoint(20);
f3();
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(22);
f3();