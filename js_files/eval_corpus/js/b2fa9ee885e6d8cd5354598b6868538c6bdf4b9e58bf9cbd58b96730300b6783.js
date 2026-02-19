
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
    }
FuzzerInjectionPoint(6);
    const v7 = new F4();
FuzzerInjectionPoint(7);
    for (const v8 in v7) {
FuzzerInjectionPoint(8);
        function f9() {
FuzzerInjectionPoint(9);
            return v8;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        f9.name;
FuzzerInjectionPoint(12);
        const v11 = f9();
FuzzerInjectionPoint(13);
        v11.charAt(v11);
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return v7;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v13 = f0(f0, f0, f0);
FuzzerInjectionPoint(18);
f0(f0, v13, v13);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);