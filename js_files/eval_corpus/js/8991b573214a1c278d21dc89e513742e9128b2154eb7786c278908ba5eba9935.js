
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function F4() {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
        this.f = 536870887;
FuzzerInjectionPoint(5);
        this.d = 536870887;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v7 = new F4();
FuzzerInjectionPoint(8);
    for (const v8 in v7) {
FuzzerInjectionPoint(9);
        v8 in v7;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return v7;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v10 = f0();
FuzzerInjectionPoint(14);
f0(v10, v10, v10);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);