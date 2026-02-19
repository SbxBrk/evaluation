
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [536870912,4];
FuzzerInjectionPoint(3);
    for (let [i5, i6] = (() => {
FuzzerInjectionPoint(4);
            0 >>> 0;
FuzzerInjectionPoint(5);
            return [0, 10];
FuzzerInjectionPoint(6);
        })();

        (() => {
FuzzerInjectionPoint(8);
            class C8 extends Date {

                constructor(a10, a11, a12, a13) {
FuzzerInjectionPoint(10);
                    function f14(a15, a16) {
FuzzerInjectionPoint(11);
                        return f14;
FuzzerInjectionPoint(12);
                    }
FuzzerInjectionPoint(13);
                    f14(a11, C8);
FuzzerInjectionPoint(14);
                    super();
FuzzerInjectionPoint(15);
                }

            }
FuzzerInjectionPoint(17);
            new C8(C8, Date, C8, C8);
FuzzerInjectionPoint(18);
            i6 % i6;
FuzzerInjectionPoint(19);
            i5 !== i5;
FuzzerInjectionPoint(20);
            return i5;
FuzzerInjectionPoint(21);
        })();

        ) {
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    const v25 = v1[7];
FuzzerInjectionPoint(25);
    const v26 = v25 ?? v25;
FuzzerInjectionPoint(26);
    v26 ?? v26;
FuzzerInjectionPoint(27);
    return f0;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f0();
FuzzerInjectionPoint(30);
f0();
FuzzerInjectionPoint(31);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(32);
f0();