
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-9223372036854775807,9007199254740990];
FuzzerInjectionPoint(2);
const v2 = 64 !== 64;
FuzzerInjectionPoint(3);
const v4 = new Set();
FuzzerInjectionPoint(4);
function f5() {
FuzzerInjectionPoint(5);
    let [v6] = v4;
FuzzerInjectionPoint(6);
    +v2;
FuzzerInjectionPoint(7);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(8);
        v0["p" + v8] = v8;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v18 = {

        p(a12, a13) {
FuzzerInjectionPoint(12);
            try { this(v0); } catch (e) {}
FuzzerInjectionPoint(13);
            a13[0][0].small();
FuzzerInjectionPoint(14);
            return v2;
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    try { v18.p(); } catch (e) {}
FuzzerInjectionPoint(18);
    v18["p"]("p", "p");
FuzzerInjectionPoint(19);
    return f5;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
for (let v22 = 0; v22 < 25; v22++) {
FuzzerInjectionPoint(22);
    v4["p" + v22] = v22;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
const v25 = f5();
FuzzerInjectionPoint(25);
f5();
FuzzerInjectionPoint(26);
const v27 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(27);
function f28(a29, a30) {
FuzzerInjectionPoint(28);
    %OptimizeFunctionOnNextCall(v25);
FuzzerInjectionPoint(29);
    v25();
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
v27.toString = f28;
FuzzerInjectionPoint(32);
class C32 extends Set {

    [v27] = v27;

}