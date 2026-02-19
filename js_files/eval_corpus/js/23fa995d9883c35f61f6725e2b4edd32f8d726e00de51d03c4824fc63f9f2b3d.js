
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v18 = {

        p(a4, a5) {
FuzzerInjectionPoint(4);
            class C6 {

            }
FuzzerInjectionPoint(6);
            const v7 = /abc?/musg;
FuzzerInjectionPoint(7);
            function f8(a9, a10) {
FuzzerInjectionPoint(8);
                a9.unicodeSets;
FuzzerInjectionPoint(9);
                a9.multiline;
FuzzerInjectionPoint(10);
                const v15 = {

                    p(a14) {
FuzzerInjectionPoint(12);
                        return a9;
FuzzerInjectionPoint(13);
                    },

                };
FuzzerInjectionPoint(15);
                return f8;
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            const v16 = f8(Uint8Array);
FuzzerInjectionPoint(18);
            f8(v7);
FuzzerInjectionPoint(19);
            return v16;
FuzzerInjectionPoint(20);
        },

    };
FuzzerInjectionPoint(22);
    v18.p();
FuzzerInjectionPoint(23);
    try { v18.p(v18, f1); } catch (e) {}
FuzzerInjectionPoint(24);
    v18["p"]();
FuzzerInjectionPoint(25);
    return f1;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
const v23 = f1();
FuzzerInjectionPoint(28);
f1();
FuzzerInjectionPoint(29);
const v25 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(30);
function f26(a27, a28) {
FuzzerInjectionPoint(31);
    %OptimizeFunctionOnNextCall(v23);
FuzzerInjectionPoint(32);
    v23();
FuzzerInjectionPoint(33);
    return a28;
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
v25.toString = f26;
FuzzerInjectionPoint(36);
class C30 extends Set {

    [v25] = v25;

}