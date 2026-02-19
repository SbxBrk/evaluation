
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    const v3 = [536870912,4];
FuzzerInjectionPoint(5);
    Object.defineProperty(v3, 7, { configurable: true, enumerable: true, value: v3 });
FuzzerInjectionPoint(6);
    for (let [i19, i20] = (() => {
FuzzerInjectionPoint(7);
            class C5 {

            }
FuzzerInjectionPoint(9);
            function f6(a7) {
FuzzerInjectionPoint(10);
                v3 ?? a7;
FuzzerInjectionPoint(11);
                a7 >>> f6;
FuzzerInjectionPoint(12);
                const v15 = {

                    f: a7,

                    [0](a11) {
FuzzerInjectionPoint(15);
                    },

                    set g(a13) {
FuzzerInjectionPoint(17);
                        super.max(a13, C5, a7);
FuzzerInjectionPoint(18);
                    },

                };
FuzzerInjectionPoint(20);
                v15[0] = v15;
FuzzerInjectionPoint(21);
                return 0;
FuzzerInjectionPoint(22);
            }
FuzzerInjectionPoint(23);
            try { f6(v3); } catch (e) {}
FuzzerInjectionPoint(24);
            f6();
FuzzerInjectionPoint(25);
            %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(26);
            return [0, 10];
FuzzerInjectionPoint(27);
        })();

        (() => {
FuzzerInjectionPoint(29);
            -890623614 !== i20;
FuzzerInjectionPoint(30);
            function f22() {
FuzzerInjectionPoint(31);
                return v3;
FuzzerInjectionPoint(32);
            }
FuzzerInjectionPoint(33);
            const t4 = f22.constructor;
FuzzerInjectionPoint(34);
            t4(C1);
FuzzerInjectionPoint(35);
            return i19;
FuzzerInjectionPoint(36);
        })();

        ) {
FuzzerInjectionPoint(38);
    }
FuzzerInjectionPoint(39);
    v3 ?? v3;
FuzzerInjectionPoint(40);
    return f2;
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
f2.apply();
FuzzerInjectionPoint(43);
f2();
FuzzerInjectionPoint(44);
f2();
FuzzerInjectionPoint(45);
%OptimizeMaglevOnNextCall(f2);