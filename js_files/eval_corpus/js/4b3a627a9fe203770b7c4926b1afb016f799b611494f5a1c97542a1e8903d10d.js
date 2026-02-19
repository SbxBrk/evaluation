
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2(a3) {
FuzzerInjectionPoint(3);
        return f2;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v5 = Math.round(Math);
FuzzerInjectionPoint(6);
    function F6(a8, a9) {
FuzzerInjectionPoint(7);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
        this.f = f2;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v10 = new F6();
FuzzerInjectionPoint(11);
    const t10 = v10.constructor;
FuzzerInjectionPoint(12);
    const v12 = new t10(v5, f2);
FuzzerInjectionPoint(13);
    return v12;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v13 = f0(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
f0(v13);
FuzzerInjectionPoint(19);