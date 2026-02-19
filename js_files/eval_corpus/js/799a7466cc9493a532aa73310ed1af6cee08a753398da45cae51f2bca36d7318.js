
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
    v11.preventExtensions(v9);
FuzzerInjectionPoint(10);
    v11.seal(v9);
FuzzerInjectionPoint(11);
    const v14 = v11.freeze(v9);
FuzzerInjectionPoint(12);
    const t11 = v14.constructor;
FuzzerInjectionPoint(13);
    new t11();
FuzzerInjectionPoint(14);
    return v14;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v18 = f0(f0(f0));
FuzzerInjectionPoint(17);
v18.h = v18;
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0(v18);
FuzzerInjectionPoint(20);