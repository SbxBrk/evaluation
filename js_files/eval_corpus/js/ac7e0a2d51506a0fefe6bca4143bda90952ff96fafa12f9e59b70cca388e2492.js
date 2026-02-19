
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        function f8() {
FuzzerInjectionPoint(4);
            for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(5);
                function F11(a13, a14) {
FuzzerInjectionPoint(6);
                    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
                    const t6 = a13.split.constructor;
FuzzerInjectionPoint(8);
                    const v17 = t6();
FuzzerInjectionPoint(9);
                    v17.arguments = v17;
FuzzerInjectionPoint(10);
                }
FuzzerInjectionPoint(11);
                try { new F11(v9); } catch (e) {}
FuzzerInjectionPoint(12);
                new F11("-5");
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            return a7;
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        f8();
FuzzerInjectionPoint(17);
        return f4;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    f4();
FuzzerInjectionPoint(20);
    return f0;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f0();
FuzzerInjectionPoint(23);
f0();
FuzzerInjectionPoint(24);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(25);
f0();
FuzzerInjectionPoint(26);