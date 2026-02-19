
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function F4() {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
        function f6() {
FuzzerInjectionPoint(5);
            return a3;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        function f7(a8) {
FuzzerInjectionPoint(8);
            const v11 = {

                105: f6,

                p(a10) {
FuzzerInjectionPoint(11);
                    return a8;
FuzzerInjectionPoint(12);
                },

            };
FuzzerInjectionPoint(14);
            return a3;
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        Object.defineProperty(this, "f", { get: f6, set: f7 });
FuzzerInjectionPoint(17);
        this.f = 536870887;
FuzzerInjectionPoint(18);
        this.d = 536870887;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    const v13 = new F4();
FuzzerInjectionPoint(21);
    for (const v14 in v13) {
FuzzerInjectionPoint(22);
        v14 in v13;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    return f0;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f0(f0, f0(), f0);
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(28);
f0();