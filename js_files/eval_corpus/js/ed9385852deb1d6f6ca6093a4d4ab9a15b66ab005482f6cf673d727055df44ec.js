
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    let [v3] = v1;
FuzzerInjectionPoint(4);
    const v20 = {

        p(a5, a6) {
FuzzerInjectionPoint(6);
            function f7(a8, a9, a10) {
FuzzerInjectionPoint(7);
                class C11 {

                    constructor(a13, a14) {
FuzzerInjectionPoint(9);
                        /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(10);
                    }

                }
FuzzerInjectionPoint(12);
                try { new C11(f7, a8); } catch (e) {}
FuzzerInjectionPoint(13);
                new C11();
FuzzerInjectionPoint(14);
                return v3;
FuzzerInjectionPoint(15);
            }
FuzzerInjectionPoint(16);
            f7();
FuzzerInjectionPoint(17);
            f7();
FuzzerInjectionPoint(18);
            return f2;
FuzzerInjectionPoint(19);
        },

    };
FuzzerInjectionPoint(21);
    try { v20.p(); } catch (e) {}
FuzzerInjectionPoint(22);
    return f2;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
const v22 = f2();
FuzzerInjectionPoint(25);
f2();
FuzzerInjectionPoint(26);
const v24 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(27);
function f25(a26, a27) {
FuzzerInjectionPoint(28);
    %OptimizeFunctionOnNextCall(v22);
FuzzerInjectionPoint(29);
    v22();
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
v24.toString = f25;
FuzzerInjectionPoint(32);
class C29 extends Set {

    [v24] = v24;

}