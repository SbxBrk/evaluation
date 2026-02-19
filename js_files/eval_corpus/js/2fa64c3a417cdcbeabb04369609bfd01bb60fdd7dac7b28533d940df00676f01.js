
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
    const v12 = v11.freeze(v9);
FuzzerInjectionPoint(10);
    const t9 = v12.constructor;
FuzzerInjectionPoint(11);
    new t9(v9, v9, v12, v11);
FuzzerInjectionPoint(12);
    return F4;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v15 = f0(f0);
FuzzerInjectionPoint(15);
f0(v15);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0(v15);
FuzzerInjectionPoint(18);