
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    try { a1(); } catch (e) {}
FuzzerInjectionPoint(3);
    for (let i5 = 0, i6 = 10;

        (() => {
FuzzerInjectionPoint(5);
            const v7 = i5 % i5;
FuzzerInjectionPoint(6);
            v7 / v7;
FuzzerInjectionPoint(7);
            function f9() {
FuzzerInjectionPoint(8);
                const v14 = {

                    p(a11) {
FuzzerInjectionPoint(10);
                        return eval();
FuzzerInjectionPoint(11);
                    },

                };
FuzzerInjectionPoint(13);
                return i5;
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            constructor(f9);
FuzzerInjectionPoint(16);
            function f17(a18, a19, a20) {
FuzzerInjectionPoint(17);
                return a19;
FuzzerInjectionPoint(18);
            }
FuzzerInjectionPoint(19);
            function f21(a22, a23, a24) {
FuzzerInjectionPoint(20);
                return f0;
FuzzerInjectionPoint(21);
            }
FuzzerInjectionPoint(22);
            i5--;
FuzzerInjectionPoint(23);
            return i6;
FuzzerInjectionPoint(24);
        })();

        i6--) {
FuzzerInjectionPoint(26);
        i6--;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    return f0;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f0(f0);
FuzzerInjectionPoint(31);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(32);
f0();