
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    ~BigUint64Array;
FuzzerInjectionPoint(3);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(4);
        const v11 = { ...f7 };
FuzzerInjectionPoint(5);
        return a8;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v12 = f7?.bind;
FuzzerInjectionPoint(8);
    try { v12(); } catch (e) {}
FuzzerInjectionPoint(9);
    try { v12(); } catch (e) {}
FuzzerInjectionPoint(10);
    function f15(a16) {
FuzzerInjectionPoint(11);
        return a16 / a16;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f15(10);
FuzzerInjectionPoint(14);
    const v22 = {

        [a2](a20, a21) {
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    return BigUint64Array;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f1(f1, f1(), f1);
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(22);
f1();