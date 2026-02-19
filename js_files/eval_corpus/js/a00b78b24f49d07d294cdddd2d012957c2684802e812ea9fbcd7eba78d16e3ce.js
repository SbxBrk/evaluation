
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new Set();
FuzzerInjectionPoint(2);
function f6() {
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        v5.delete();
FuzzerInjectionPoint(5);
    } catch(e8) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    let [v9] = v5;
FuzzerInjectionPoint(8);
    const v16 = {

        p(a11, a12) {
FuzzerInjectionPoint(10);
            a11.e = 168;
FuzzerInjectionPoint(11);
            v9 ?? a12[0];
FuzzerInjectionPoint(12);
            let v15 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(13);
            return v15;
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    try { v16.p(f6, 1073741824); } catch (e) {}
FuzzerInjectionPoint(17);
    const v19 = v16["p"]("p", "p");
FuzzerInjectionPoint(18);
    const v20 = v19.valueOf();
FuzzerInjectionPoint(19);
    const v21 = v20 >>> v20;
FuzzerInjectionPoint(20);
    const v23 = new Uint8ClampedArray();
FuzzerInjectionPoint(21);
    for (const v24 in v23) {
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    const v26 = {

        h: Set,

        b: v21,

        [512]: 2781,

        d: v19,

        get f() {
FuzzerInjectionPoint(29);
        },

    };
FuzzerInjectionPoint(31);
    return f6;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
const v27 = f6();
FuzzerInjectionPoint(34);
f6();
FuzzerInjectionPoint(35);
const v29 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(36);
function f30(a31, a32) {
FuzzerInjectionPoint(37);
    %OptimizeFunctionOnNextCall(v27);
FuzzerInjectionPoint(38);
    v27();
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
v29.toString = f30;
FuzzerInjectionPoint(41);
class C34 extends Set {

    [v29] = v29;

}