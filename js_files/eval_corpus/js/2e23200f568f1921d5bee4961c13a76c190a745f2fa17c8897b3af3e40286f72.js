
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    p(a3, a4) {
FuzzerInjectionPoint(3);
    }

}
FuzzerInjectionPoint(5);
function f5() {
FuzzerInjectionPoint(6);
    const v6 = [536870912,4];
FuzzerInjectionPoint(7);
    for (let [i18, i19] = (() => {
FuzzerInjectionPoint(8);
            class C8 {

            }
FuzzerInjectionPoint(10);
            const v9 = v6.length;
FuzzerInjectionPoint(11);
            const v10 = {};
FuzzerInjectionPoint(12);
            const t4 = {};
FuzzerInjectionPoint(13);
            t4.f = "n";
FuzzerInjectionPoint(14);
            const t6 = {};
FuzzerInjectionPoint(15);
            t6.a = v9;
FuzzerInjectionPoint(16);
            const v13 = {};
FuzzerInjectionPoint(17);
            v13.f = "n";
FuzzerInjectionPoint(18);
            v13.e = 0;
FuzzerInjectionPoint(19);
            const v16 = {

                set g(a15) {
FuzzerInjectionPoint(21);
                },

            };
FuzzerInjectionPoint(23);
            return [0, 10];
FuzzerInjectionPoint(24);
        })();

        (() => {
FuzzerInjectionPoint(26);
            function f20() {
FuzzerInjectionPoint(27);
                return f5;
FuzzerInjectionPoint(28);
            }
FuzzerInjectionPoint(29);
            const v21 = f20.constructor;
FuzzerInjectionPoint(30);
            const t4 = v21(C1);
FuzzerInjectionPoint(31);
            t4(f5, f5, v21);
FuzzerInjectionPoint(32);
            return i18;
FuzzerInjectionPoint(33);
        })();

        ) {
FuzzerInjectionPoint(35);
    }
FuzzerInjectionPoint(36);
    return v6;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
f5.apply();
FuzzerInjectionPoint(39);
f5();
FuzzerInjectionPoint(40);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(41);
f5();