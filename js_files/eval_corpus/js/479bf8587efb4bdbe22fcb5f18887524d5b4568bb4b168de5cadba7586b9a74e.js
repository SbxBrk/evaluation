
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [536870912,4];
FuzzerInjectionPoint(3);
    Object.defineProperty(v1, 7, { configurable: true, enumerable: true, value: v1 });
FuzzerInjectionPoint(4);
    for (let [i15, i16] = (() => {
FuzzerInjectionPoint(5);
            class C3 {

            }
FuzzerInjectionPoint(7);
            function f4(a5) {
FuzzerInjectionPoint(8);
                a5 ?? a5;
FuzzerInjectionPoint(9);
                const v12 = {

                    f: a5,

                    [0](a8) {
FuzzerInjectionPoint(12);
                    },

                    set g(a10) {
FuzzerInjectionPoint(14);
                        super.max(a10, C3, a5);
FuzzerInjectionPoint(15);
                    },

                };
FuzzerInjectionPoint(17);
                return v12;
FuzzerInjectionPoint(18);
            }
FuzzerInjectionPoint(19);
            f4();
FuzzerInjectionPoint(20);
            %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(21);
            return [0, 10];
FuzzerInjectionPoint(22);
        })();

        (() => {
FuzzerInjectionPoint(24);
            i16 !== i16;
FuzzerInjectionPoint(25);
            function f18() {
FuzzerInjectionPoint(26);
            }
FuzzerInjectionPoint(27);
            i15 !== i15;
FuzzerInjectionPoint(28);
            return i15;
FuzzerInjectionPoint(29);
        })();

        ) {
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    v1[7];
FuzzerInjectionPoint(33);
    return f0;
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
f0();
FuzzerInjectionPoint(36);
f0();
FuzzerInjectionPoint(37);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(38);
f0();