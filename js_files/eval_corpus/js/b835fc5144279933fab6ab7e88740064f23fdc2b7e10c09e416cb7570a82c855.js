
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Set();
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        v3.delete();
FuzzerInjectionPoint(5);
    } catch(e6) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    let [v7] = v3;
FuzzerInjectionPoint(8);
    const v15 = {

        __proto__: 1000,

        f: v7,

        get a() {
FuzzerInjectionPoint(12);
        },

        p(a10, a11) {
FuzzerInjectionPoint(14);
            a10.e = a10;
FuzzerInjectionPoint(15);
            const v12 = a11[0];
FuzzerInjectionPoint(16);
            v12 ?? v12;
FuzzerInjectionPoint(17);
            let v14 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(18);
            return v14;
FuzzerInjectionPoint(19);
        },

    };
FuzzerInjectionPoint(21);
    try { v15.p(f4, 1073741824); } catch (e) {}
FuzzerInjectionPoint(22);
    const v18 = v15["p"]("p", "p");
FuzzerInjectionPoint(23);
    let v19;
FuzzerInjectionPoint(24);
    try { v19 = v18.valueOf(); } catch (e) {}
FuzzerInjectionPoint(25);
    v19 >>> v19;
FuzzerInjectionPoint(26);
    v18.dotAll;
FuzzerInjectionPoint(27);
    const v23 = {

        get f() {
FuzzerInjectionPoint(29);
        },

    };
FuzzerInjectionPoint(31);
    class C24 {

    }
FuzzerInjectionPoint(33);
    new Float64Array(257);
FuzzerInjectionPoint(34);
    return f4;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
const v28 = f4();
FuzzerInjectionPoint(37);
f4();
FuzzerInjectionPoint(38);
const v30 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(39);
function f31(a32, a33) {
FuzzerInjectionPoint(40);
    %OptimizeFunctionOnNextCall(v28);
FuzzerInjectionPoint(41);
    v28();
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
v30.toString = f31;
FuzzerInjectionPoint(44);
class C35 extends Set {

    [v30] = v30;

}