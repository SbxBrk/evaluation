
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    ~BigUint64Array;
FuzzerInjectionPoint(3);
    function f6(a7) {
FuzzerInjectionPoint(4);
        return a2;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f6.e = f6;
FuzzerInjectionPoint(7);
    f6();
FuzzerInjectionPoint(8);
    const v12 = {

        [a2](a10, a11) {
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    return BigUint64Array;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1(f1, BigUint64Array, f1);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
f1();