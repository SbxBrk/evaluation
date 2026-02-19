
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
let v4 = 1n;
FuzzerInjectionPoint(5);
let v5 = -1024;
FuzzerInjectionPoint(6);
const v7 = new Set();
FuzzerInjectionPoint(7);
function f8() {
FuzzerInjectionPoint(8);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(9);
        v5 **= v9;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    let [v10] = v7;
FuzzerInjectionPoint(12);
    const v16 = {

        p(a12, a13) {
FuzzerInjectionPoint(14);
            class C14 {

            }
FuzzerInjectionPoint(16);
            C14.valueOf = f0;
FuzzerInjectionPoint(17);
            let v15 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(18);
            return v15;
FuzzerInjectionPoint(19);
        },

    };
FuzzerInjectionPoint(21);
    let v17;
FuzzerInjectionPoint(22);
    try { v17 = v16.p(); } catch (e) {}
FuzzerInjectionPoint(23);
    function f18() {
FuzzerInjectionPoint(24);
        v4 **= v4;
FuzzerInjectionPoint(25);
        return v4;
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    Object.defineProperty(v17, "valueOf", { enumerable: true, value: f18 });
FuzzerInjectionPoint(28);
    v17.valueOf();
FuzzerInjectionPoint(29);
    v16["p"]();
FuzzerInjectionPoint(30);
    const v26 = {

        set a(a23) {
FuzzerInjectionPoint(32);
            eval(a23);
FuzzerInjectionPoint(33);
        },

    };
FuzzerInjectionPoint(35);
    return f8;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
const v27 = f8();
FuzzerInjectionPoint(38);
f8();
FuzzerInjectionPoint(39);
const v29 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(40);
function f30(a31, a32) {
FuzzerInjectionPoint(41);
    %OptimizeFunctionOnNextCall(v27);
FuzzerInjectionPoint(42);
    v27();
FuzzerInjectionPoint(43);
    return a32;
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
v29.toString = f30;
FuzzerInjectionPoint(46);
class C34 extends Set {

    [v29] = v29;

}