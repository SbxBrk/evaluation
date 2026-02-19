
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = /W/dsgi;
FuzzerInjectionPoint(3);
    const v4 = ({ 105: v2, __proto__: v2 })[105];
FuzzerInjectionPoint(4);
    v4?.constructor;
FuzzerInjectionPoint(5);
    function F6(a8, a9, a10) {
FuzzerInjectionPoint(6);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
        a9.g = a9;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v11 = new F6(v2, v2);
FuzzerInjectionPoint(10);
    const t9 = v11.constructor;
FuzzerInjectionPoint(11);
    new t9(v4, v4);
FuzzerInjectionPoint(12);
    return F6;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0(f0);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0(f0);
FuzzerInjectionPoint(18);