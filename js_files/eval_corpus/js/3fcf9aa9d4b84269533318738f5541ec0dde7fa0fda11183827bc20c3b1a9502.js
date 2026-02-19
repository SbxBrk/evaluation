
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const t1 = 13;
FuzzerInjectionPoint(3);
    t1.b = (4.0 / (4096 & a3)) << a3;
FuzzerInjectionPoint(4);
    function f11() {
FuzzerInjectionPoint(5);
        const v12 = [536870912,4];
FuzzerInjectionPoint(6);
        const v18 = {

            [Symbol]() {
FuzzerInjectionPoint(8);
                const v17 = {

                    next() {
FuzzerInjectionPoint(10);
                        const v16 = {

                            get h() {
FuzzerInjectionPoint(12);
                                return a3;
FuzzerInjectionPoint(13);
                            },

                        };
FuzzerInjectionPoint(15);
                        return v12;
FuzzerInjectionPoint(16);
                    },

                };
FuzzerInjectionPoint(18);
            },

        };
FuzzerInjectionPoint(20);
        const v19 = [-851253691,-2147483649,1981728329,-265362428,11,15,-1721344785,674640019,-58871,-268435456];
FuzzerInjectionPoint(21);
        class C20 {

            toString(a22, a23, a24, a25) {
FuzzerInjectionPoint(23);
                a25.every(a24, v19);
FuzzerInjectionPoint(24);
            }

        }
FuzzerInjectionPoint(26);
        function f27() {
FuzzerInjectionPoint(27);
            return 13;
FuzzerInjectionPoint(28);
        }
FuzzerInjectionPoint(29);
        Object.defineProperty(v12, "valueOf", { configurable: true, value: f27 });
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    f11();
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
f2(13, f2, 13);
FuzzerInjectionPoint(34);
f2();
FuzzerInjectionPoint(35);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(36);
f2(13, 13, Symbol);