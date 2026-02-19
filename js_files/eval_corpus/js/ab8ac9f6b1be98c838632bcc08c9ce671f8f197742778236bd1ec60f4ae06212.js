
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = f0(f0, f0);
FuzzerInjectionPoint(5);
class C4 {

}
FuzzerInjectionPoint(7);
class C6 {

}
FuzzerInjectionPoint(9);
const v8 = new Set();
FuzzerInjectionPoint(10);
function f9() {
FuzzerInjectionPoint(11);
    try {
FuzzerInjectionPoint(12);
        Set.delete();
FuzzerInjectionPoint(13);
    } catch(e11) {
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    let [v12] = v8;
FuzzerInjectionPoint(16);
    const v30 = {

        p(a14, a15) {
FuzzerInjectionPoint(18);
            C6[0];
FuzzerInjectionPoint(19);
            let v17 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(20);
            super["size"] = "size";
FuzzerInjectionPoint(21);
            function F18(a20, a21) {
FuzzerInjectionPoint(22);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(23);
                this.c = a15;
FuzzerInjectionPoint(24);
                this.b = C4;
FuzzerInjectionPoint(25);
            }
FuzzerInjectionPoint(26);
            new F18(C4, C6);
FuzzerInjectionPoint(27);
            new F18();
FuzzerInjectionPoint(28);
            ~v3;
FuzzerInjectionPoint(29);
            const v26 = new SharedArrayBuffer(a15);
FuzzerInjectionPoint(30);
            new DataView(v26);
FuzzerInjectionPoint(31);
            new F18(v12);
FuzzerInjectionPoint(32);
            return v17;
FuzzerInjectionPoint(33);
        },

    };
FuzzerInjectionPoint(35);
    try { v30.p(); } catch (e) {}
FuzzerInjectionPoint(36);
    const v33 = v30["p"]();
FuzzerInjectionPoint(37);
    v33.valueOf();
FuzzerInjectionPoint(38);
    const v35 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(44);
    v35.exports;
FuzzerInjectionPoint(45);
    v33.dotAll;
FuzzerInjectionPoint(46);
    return f9;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
const v38 = f9();
FuzzerInjectionPoint(49);
f9();
FuzzerInjectionPoint(50);
const v40 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(51);
function f41(a42, a43) {
FuzzerInjectionPoint(52);
    %OptimizeFunctionOnNextCall(v38);
FuzzerInjectionPoint(53);
    v38();
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
v40.toString = f41;
FuzzerInjectionPoint(56);
class C45 extends Set {

    [v40] = v40;

}