
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Set();
FuzzerInjectionPoint(2);
function f5() {
FuzzerInjectionPoint(3);
    v4.delete();
FuzzerInjectionPoint(4);
    let [v7] = v4;
FuzzerInjectionPoint(5);
    const v14 = {

        p(a9, a10) {
FuzzerInjectionPoint(7);
            a9.e = 168;
FuzzerInjectionPoint(8);
            v7 ?? a10[0];
FuzzerInjectionPoint(9);
            let v13 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(10);
            return v13;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    try { v14.p(v14, 168); } catch (e) {}
FuzzerInjectionPoint(14);
    const v17 = v14["p"]("p", "p");
FuzzerInjectionPoint(15);
    const v18 = v17.valueOf(v14, "p");
FuzzerInjectionPoint(16);
    const v19 = v18 >>> v18;
FuzzerInjectionPoint(17);
    v17.dotAll;
FuzzerInjectionPoint(18);
    const v22 = {

        b: v19,

        [512]: 2781,

        d: v17,

        get f() {
FuzzerInjectionPoint(23);
            return this;
FuzzerInjectionPoint(24);
        },

    };
FuzzerInjectionPoint(26);
    return f5;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
const v23 = f5();
FuzzerInjectionPoint(29);
f5();
FuzzerInjectionPoint(30);
const v25 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(31);
function f26(a27, a28) {
FuzzerInjectionPoint(32);
    %OptimizeFunctionOnNextCall(v23);
FuzzerInjectionPoint(33);
    v23();
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
v25.toString = f26;
FuzzerInjectionPoint(36);
class C30 extends Set {

    [v25] = v25;

}