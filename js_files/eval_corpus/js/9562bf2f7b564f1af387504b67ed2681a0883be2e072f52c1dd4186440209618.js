
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [536870912,4];
FuzzerInjectionPoint(3);
    for (let [i15, i16] = (() => {
FuzzerInjectionPoint(4);
            class C3 {

            }
FuzzerInjectionPoint(6);
            function f4(a5) {
FuzzerInjectionPoint(7);
                a5 >>> a5;
FuzzerInjectionPoint(8);
                const v12 = {

                    f: a5,

                    [0](a8) {
FuzzerInjectionPoint(11);
                    },

                    set g(a10) {
FuzzerInjectionPoint(13);
                        super.max(a10, C3, a5);
FuzzerInjectionPoint(14);
                    },

                };
FuzzerInjectionPoint(16);
                return v12;
FuzzerInjectionPoint(17);
            }
FuzzerInjectionPoint(18);
            f4();
FuzzerInjectionPoint(19);
            %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(20);
            return [0, 10];
FuzzerInjectionPoint(21);
        })();

        (() => {
FuzzerInjectionPoint(23);
            i16 !== i16;
FuzzerInjectionPoint(24);
            function f18() {
FuzzerInjectionPoint(25);
                return f0;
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
    const v24 = v1[7];
FuzzerInjectionPoint(33);
    v24 ?? v24;
FuzzerInjectionPoint(34);
    return f0;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
const v26 = {};
FuzzerInjectionPoint(37);
f0();
FuzzerInjectionPoint(38);
f0();
FuzzerInjectionPoint(39);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(40);
f0();