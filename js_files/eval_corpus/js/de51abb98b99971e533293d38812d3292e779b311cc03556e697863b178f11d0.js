
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        v1.delete();
FuzzerInjectionPoint(5);
        const v6 = new Uint8Array();
FuzzerInjectionPoint(6);
        for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(7);
            v6[3083 % v7];
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    } catch(e10) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    let [v11] = v1;
FuzzerInjectionPoint(12);
    const v17 = {

        p(a13, a14) {
FuzzerInjectionPoint(14);
            const v15 = a14[0];
FuzzerInjectionPoint(15);
            v15 ?? v15;
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    try { v17.p(); } catch (e) {}
FuzzerInjectionPoint(19);
    const v20 = v17["p"]("p", "p");
FuzzerInjectionPoint(20);
    try { v20.valueOf(); } catch (e) {}
FuzzerInjectionPoint(21);
    class C22 {

    }
FuzzerInjectionPoint(23);
    try { C22(); } catch (e) {}
FuzzerInjectionPoint(24);
    return f2;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
const v24 = f2();
FuzzerInjectionPoint(27);
f2();
FuzzerInjectionPoint(28);
const v26 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(29);
function f27(a28, a29) {
FuzzerInjectionPoint(30);
    %OptimizeFunctionOnNextCall(v24);
FuzzerInjectionPoint(31);
    v24();
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
v26.toString = f27;
FuzzerInjectionPoint(34);
class C31 extends Set {

    [v26] = v26;

}