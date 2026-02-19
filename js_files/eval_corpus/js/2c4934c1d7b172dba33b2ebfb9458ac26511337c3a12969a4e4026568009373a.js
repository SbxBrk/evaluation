
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function F2(a4, a5, a6) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
        const v7 = this.constructor;
FuzzerInjectionPoint(5);
        v7.g = v7;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    new F2();
FuzzerInjectionPoint(8);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(9);
        for (const v13 in a12) {
FuzzerInjectionPoint(10);
            a12.hasOwnProperty(v13);
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        return a11;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f9(F2, F2, F2);
FuzzerInjectionPoint(15);
    f9();
FuzzerInjectionPoint(16);
    return f0;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f0(f0(f0));
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);