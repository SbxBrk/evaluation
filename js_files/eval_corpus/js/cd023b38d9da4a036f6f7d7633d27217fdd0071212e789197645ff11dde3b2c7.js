
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function F4(a6, a7) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
        a7--;
FuzzerInjectionPoint(5);
        this.c = a7;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v9 = new F4(1322012189, -65536);
FuzzerInjectionPoint(8);
    const v11 = ({}).constructor;
FuzzerInjectionPoint(9);
    v11.seal(v9);
FuzzerInjectionPoint(10);
    const v13 = v11.freeze(v9);
FuzzerInjectionPoint(11);
    const t10 = v13.constructor;
FuzzerInjectionPoint(12);
    new t10();
FuzzerInjectionPoint(13);
    return v13;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0(f0);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);