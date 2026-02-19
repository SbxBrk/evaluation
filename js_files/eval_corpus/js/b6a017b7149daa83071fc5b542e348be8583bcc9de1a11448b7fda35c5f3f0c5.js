
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(256);
FuzzerInjectionPoint(2);
new Uint16Array(12);
FuzzerInjectionPoint(3);
function F7(a9, a10, a11, a12) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    this.h = Uint16Array;
FuzzerInjectionPoint(6);
    this.f = a12;
FuzzerInjectionPoint(7);
    this.e = a9;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v13 = new F7(12, 12, 12, 257);
FuzzerInjectionPoint(10);
const v14 = new F7(12, v2, 257, 256);
FuzzerInjectionPoint(11);
const v15 = new F7(12, 12, 257, 12);
FuzzerInjectionPoint(12);
function f17() {
FuzzerInjectionPoint(13);
    const v26 = {

        ..."M",

        p(a19, a20) {
FuzzerInjectionPoint(16);
            let v21 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(17);
            return v21;
FuzzerInjectionPoint(18);
        },

        [v14](a23, a24, a25) {
FuzzerInjectionPoint(20);
        },

        d: v15,

    };
FuzzerInjectionPoint(23);
    const v28 = v26["p"]();
FuzzerInjectionPoint(24);
    const v30 = v28.constructor.bind(v28);
FuzzerInjectionPoint(25);
    new F7(257, v13, "p", 256);
FuzzerInjectionPoint(26);
    v2[255] &&= v30;
FuzzerInjectionPoint(27);
    return f17;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
const v32 = f17();
FuzzerInjectionPoint(30);
f17();
FuzzerInjectionPoint(31);
const v35 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(32);
function f36(a37, a38) {
FuzzerInjectionPoint(33);
    %OptimizeFunctionOnNextCall(v32);
FuzzerInjectionPoint(34);
    v32();
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
v35.toString = f36;
FuzzerInjectionPoint(37);
class C40 extends Set {

    [v35] = v35;

}