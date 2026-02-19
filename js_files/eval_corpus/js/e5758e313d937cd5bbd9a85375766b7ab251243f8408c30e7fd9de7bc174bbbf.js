
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new Set();
FuzzerInjectionPoint(2);
function f7() {
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        v6.delete();
FuzzerInjectionPoint(5);
    } catch(e9) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    let [v10] = v6;
FuzzerInjectionPoint(8);
    const v17 = {

        p(a12, a13) {
FuzzerInjectionPoint(10);
            a12.e = a12;
FuzzerInjectionPoint(11);
            const v14 = a13[0];
FuzzerInjectionPoint(12);
            v14 ?? v14;
FuzzerInjectionPoint(13);
            let v16 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(14);
            return v16;
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    try { v17.p(f7, 1073741824); } catch (e) {}
FuzzerInjectionPoint(18);
    const v20 = v17["p"]("p", "p");
FuzzerInjectionPoint(19);
    let v21;
FuzzerInjectionPoint(20);
    try { v21 = v20.valueOf(); } catch (e) {}
FuzzerInjectionPoint(21);
    v21 >>> v21;
FuzzerInjectionPoint(22);
    v20.dotAll;
FuzzerInjectionPoint(23);
    const v25 = {

        get f() {
FuzzerInjectionPoint(25);
        },

    };
FuzzerInjectionPoint(27);
    return f7;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
const v26 = f7();
FuzzerInjectionPoint(30);
f7();
FuzzerInjectionPoint(31);
const v29 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(32);
function f30(a31, a32) {
FuzzerInjectionPoint(33);
    %OptimizeFunctionOnNextCall(v26);
FuzzerInjectionPoint(34);
    v26();
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
v29.toString = f30;
FuzzerInjectionPoint(37);
class C34 extends Set {

    [v29] = v29;

}