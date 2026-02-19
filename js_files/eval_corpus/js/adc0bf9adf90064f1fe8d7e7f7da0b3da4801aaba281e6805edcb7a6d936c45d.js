
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        class C3 {

            valueOf(a5, a6) {
FuzzerInjectionPoint(5);
                function F9(a11, a12, a13) {
FuzzerInjectionPoint(6);
                    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
                    a12 << a12;
FuzzerInjectionPoint(8);
                }
FuzzerInjectionPoint(9);
                new F9(11, 1000n);
FuzzerInjectionPoint(10);
            }

        }
FuzzerInjectionPoint(12);
        const v16 = new C3();
FuzzerInjectionPoint(13);
        const v18 = Symbol.toPrimitive;
FuzzerInjectionPoint(14);
        try {
FuzzerInjectionPoint(15);
            v18 << Symbol;
FuzzerInjectionPoint(16);
        } catch(e20) {
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        const v23 = new Uint16Array(140);
FuzzerInjectionPoint(19);
        for (const v24 in v23) {
FuzzerInjectionPoint(20);
            v16.valueOf();
FuzzerInjectionPoint(21);
        }
FuzzerInjectionPoint(22);
        return f1;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    const v26 = f1(f0);
FuzzerInjectionPoint(25);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(26);
    return v26;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f0.apply();
FuzzerInjectionPoint(29);
f0();
FuzzerInjectionPoint(30);
f0();