
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    p(a5, a6) {
FuzzerInjectionPoint(3);
        const v9 = (a10, a11, a12) => {
FuzzerInjectionPoint(4);
            a5 - a12;
FuzzerInjectionPoint(5);
        };
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
function f19() {
FuzzerInjectionPoint(9);
    const v20 = [536870912,4];
FuzzerInjectionPoint(10);
    Object.defineProperty(v20, 7, { configurable: true, enumerable: true, value: v20 });
FuzzerInjectionPoint(11);
    for (let [i36, i37] = (() => {
FuzzerInjectionPoint(12);
            class C22 {

            }
FuzzerInjectionPoint(14);
            function f23(a24) {
FuzzerInjectionPoint(15);
                a24 ?? a24;
FuzzerInjectionPoint(16);
                a24 >>> a24;
FuzzerInjectionPoint(17);
                const v32 = {

                    f: a24,

                    [0](a28) {
FuzzerInjectionPoint(20);
                    },

                    set g(a30) {
FuzzerInjectionPoint(22);
                        super.max(a30, C22, a24);
FuzzerInjectionPoint(23);
                    },

                };
FuzzerInjectionPoint(25);
                v32[0] = v32;
FuzzerInjectionPoint(26);
            }
FuzzerInjectionPoint(27);
            try { f23(v20); } catch (e) {}
FuzzerInjectionPoint(28);
            f23();
FuzzerInjectionPoint(29);
            %OptimizeFunctionOnNextCall(f23);
FuzzerInjectionPoint(30);
            return [0, 10];
FuzzerInjectionPoint(31);
        })();

        (() => {
FuzzerInjectionPoint(33);
            i37 !== i37;
FuzzerInjectionPoint(34);
            function f39() {
FuzzerInjectionPoint(35);
            }
FuzzerInjectionPoint(36);
            const t3 = f39.constructor;
FuzzerInjectionPoint(37);
            t3(C3);
FuzzerInjectionPoint(38);
            return i36;
FuzzerInjectionPoint(39);
        })();

        ) {
FuzzerInjectionPoint(41);
    }
FuzzerInjectionPoint(42);
    v20 ?? v20;
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
f19.apply();
FuzzerInjectionPoint(45);
f19();
FuzzerInjectionPoint(46);
f19();
FuzzerInjectionPoint(47);
%OptimizeMaglevOnNextCall(f19);
FuzzerInjectionPoint(48);
f19();