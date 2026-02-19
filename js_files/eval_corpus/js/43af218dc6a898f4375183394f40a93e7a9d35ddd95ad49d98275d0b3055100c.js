
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 64 !== 64;
FuzzerInjectionPoint(2);
const v3 = new Set();
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    let [v5] = v3;
FuzzerInjectionPoint(5);
    const v6 = +v1;
FuzzerInjectionPoint(6);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(7);
        ("p").charAt(v6);
FuzzerInjectionPoint(8);
        "p" + v7;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v18 = {

        p(a12, a13) {
FuzzerInjectionPoint(12);
            const v14 = a13[0];
FuzzerInjectionPoint(13);
            try { v14.replace(); } catch (e) {}
FuzzerInjectionPoint(14);
            v14[0].fixed();
FuzzerInjectionPoint(15);
            return Set;
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    try { v18.p(); } catch (e) {}
FuzzerInjectionPoint(19);
    v18["p"]("p", "p");
FuzzerInjectionPoint(20);
    return f4;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const v22 = f4();
FuzzerInjectionPoint(23);
f4();
FuzzerInjectionPoint(24);
const v24 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(25);
function f25(a26, a27) {
FuzzerInjectionPoint(26);
    %OptimizeFunctionOnNextCall(v22);
FuzzerInjectionPoint(27);
    v22();
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
v24.toString = f25;
FuzzerInjectionPoint(30);
class C29 extends Set {

    [v24] = v24;

}