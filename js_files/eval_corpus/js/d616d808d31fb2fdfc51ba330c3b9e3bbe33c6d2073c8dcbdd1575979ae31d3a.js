
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v15 = {

        p(a3, a4) {
FuzzerInjectionPoint(4);
            function f5() {
FuzzerInjectionPoint(5);
                class C7 {

                    constructor(a9, a10) {
FuzzerInjectionPoint(7);
                        try { this(); } catch (e) {}
FuzzerInjectionPoint(8);
                        typeof "object";
FuzzerInjectionPoint(9);
                    }

                }
FuzzerInjectionPoint(11);
                const v13 = new C7();
FuzzerInjectionPoint(12);
                return v13;
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            f5();
FuzzerInjectionPoint(15);
            return f1;
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    v15.p();
FuzzerInjectionPoint(19);
    return f1;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v17 = f1();
FuzzerInjectionPoint(22);
f1();
FuzzerInjectionPoint(23);
const v19 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(24);
function f20(a21, a22) {
FuzzerInjectionPoint(25);
    %OptimizeFunctionOnNextCall(v17);
FuzzerInjectionPoint(26);
    v17();
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
v19.toString = f20;
FuzzerInjectionPoint(29);
class C24 extends Set {

    [v19] = v19;

}