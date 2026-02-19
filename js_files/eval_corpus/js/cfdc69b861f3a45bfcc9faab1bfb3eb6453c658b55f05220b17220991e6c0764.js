
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        const v7 = { [2.220446049250313e-16]: "fYthV", a: 2.220446049250313e-16, c: 2.220446049250313e-16 };
FuzzerInjectionPoint(4);
        return 2.220446049250313e-16;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v8 = f4();
FuzzerInjectionPoint(7);
    function F11(a13, a14) {
FuzzerInjectionPoint(8);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
        a14[0];
FuzzerInjectionPoint(10);
        this.g = Map;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    new F11(v8, "X");
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v17 = f0();
FuzzerInjectionPoint(16);
const v18 = f0(v17, f0, v17);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
f0(v18, v17, f0);
FuzzerInjectionPoint(19);