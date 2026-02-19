
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v4 = {

        get b() {
FuzzerInjectionPoint(4);
            return a2;
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    function f5() {
FuzzerInjectionPoint(8);
        return BigUint64Array;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    try { new f5(); } catch (e) {}
FuzzerInjectionPoint(11);
    return f5;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1(f1(f1));
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();