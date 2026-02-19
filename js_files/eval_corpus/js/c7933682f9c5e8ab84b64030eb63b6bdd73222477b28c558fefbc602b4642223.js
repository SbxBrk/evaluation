
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint32Array();
FuzzerInjectionPoint(2);
const v3 = [];
FuzzerInjectionPoint(3);
const v5 = new BigInt64Array();
FuzzerInjectionPoint(4);
const v8 = new Set();
FuzzerInjectionPoint(5);
function f9() {
FuzzerInjectionPoint(6);
    try {
FuzzerInjectionPoint(7);
        v8.delete();
FuzzerInjectionPoint(8);
    } catch(e11) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    let [v12] = v8;
FuzzerInjectionPoint(11);
    const v19 = {

        p(a14, a15) {
FuzzerInjectionPoint(13);
            a14.e = 168;
FuzzerInjectionPoint(14);
            v12 ?? a15[0];
FuzzerInjectionPoint(15);
            let v18 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(16);
            return v18;
FuzzerInjectionPoint(17);
        },

    };
FuzzerInjectionPoint(19);
    try { v19.p(f9, 1073741824); } catch (e) {}
FuzzerInjectionPoint(20);
    const v22 = v19["p"]("p", "p");
FuzzerInjectionPoint(21);
    let v23;
FuzzerInjectionPoint(22);
    try { v23 = v22.valueOf(); } catch (e) {}
FuzzerInjectionPoint(23);
    v5.h;
FuzzerInjectionPoint(24);
    const v25 = /[xyz]a\b!/dvsy;
FuzzerInjectionPoint(25);
    function F26(a28, a29) {
FuzzerInjectionPoint(26);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(27);
        const v30 = this.constructor;
FuzzerInjectionPoint(28);
        try { new v30(a28, a29); } catch (e) {}
FuzzerInjectionPoint(29);
        a28.sticky;
FuzzerInjectionPoint(30);
        a29.g = a29;
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    new F26(v25, v25);
FuzzerInjectionPoint(33);
    v23 >>> v23;
FuzzerInjectionPoint(34);
    v22.dotAll;
FuzzerInjectionPoint(35);
    const v40 = {

        h: v3,

        ...v1,

        m(a37, a38) {
FuzzerInjectionPoint(39);
        },

        get f() {
FuzzerInjectionPoint(41);
        },

    };
FuzzerInjectionPoint(43);
    return f9;
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
const v41 = f9();
FuzzerInjectionPoint(46);
f9();
FuzzerInjectionPoint(47);
const v43 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(48);
function f44(a45, a46) {
FuzzerInjectionPoint(49);
    %OptimizeFunctionOnNextCall(v41);
FuzzerInjectionPoint(50);
    v41();
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
v43.toString = f44;
FuzzerInjectionPoint(53);
class C48 extends Set {

    [v43] = v43;

}