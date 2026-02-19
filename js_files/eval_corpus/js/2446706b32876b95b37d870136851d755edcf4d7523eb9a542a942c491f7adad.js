
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.g = a6;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v8 = new F2(F2, 1073741825, 44955);
FuzzerInjectionPoint(6);
new F2(v8, 1073741825, 1073741825);
FuzzerInjectionPoint(7);
function f11() {
FuzzerInjectionPoint(8);
    const v25 = {

        p(a13, a14) {
FuzzerInjectionPoint(10);
            const v15 = /abc?/musg;
FuzzerInjectionPoint(11);
            function f16(a17, a18) {
FuzzerInjectionPoint(12);
                a17.unicodeSets;
FuzzerInjectionPoint(13);
                a17.multiline;
FuzzerInjectionPoint(14);
                const v23 = {

                    p(a22) {
FuzzerInjectionPoint(16);
                        return a17;
FuzzerInjectionPoint(17);
                    },

                };
FuzzerInjectionPoint(19);
                return a14;
FuzzerInjectionPoint(20);
            }
FuzzerInjectionPoint(21);
            f16(v15);
FuzzerInjectionPoint(22);
            return f16;
FuzzerInjectionPoint(23);
        },

    };
FuzzerInjectionPoint(25);
    const t24 = v25.p(f11, v25, v25, 1073741825, v25);
FuzzerInjectionPoint(26);
    t24(v8);
FuzzerInjectionPoint(27);
    return f11;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f11();
FuzzerInjectionPoint(30);
const v29 = f11();
FuzzerInjectionPoint(31);
const v30 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(32);
function f31(a32, a33) {
FuzzerInjectionPoint(33);
    %OptimizeFunctionOnNextCall(v29);
FuzzerInjectionPoint(34);
    v29();
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
v30.toString = f31;
FuzzerInjectionPoint(37);
class C35 extends Set {

    [v30] = v30;

}