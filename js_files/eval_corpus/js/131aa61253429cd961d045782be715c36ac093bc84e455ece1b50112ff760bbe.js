
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C1 {

}
FuzzerInjectionPoint(6);
let v2 = -4;
FuzzerInjectionPoint(7);
function f3() {
FuzzerInjectionPoint(8);
    const v13 = {

        p(a5, a6) {
FuzzerInjectionPoint(10);
            try {
FuzzerInjectionPoint(11);
                C1.p(this, this, C1);
FuzzerInjectionPoint(12);
            } catch(e8) {
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            v2--;
FuzzerInjectionPoint(15);
            this.d = this;
FuzzerInjectionPoint(16);
            let v10 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(17);
            try { v10.type(); } catch (e) {}
FuzzerInjectionPoint(18);
            return v10 - v10;
FuzzerInjectionPoint(19);
        },

    };
FuzzerInjectionPoint(21);
    try { v13.p(); } catch (e) {}
FuzzerInjectionPoint(22);
    const v17 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x09,

        0x02, 0x60, 0x00, 0x01, 0x6F, 0x60, 0x00, 0x01, 0x70, 0x02,

        0x2D, 0x02, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73,

        0x0B, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F,

        0x76, 0x33, 0x00, 0x00, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72,

        0x74, 0x73, 0x0B, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F,

        0x31, 0x5F, 0x76, 0x30, 0x00, 0x01, 0x03, 0x01, 0x00, 0x04,

        0x04, 0x01, 0x70, 0x00, 0x0A, 0x05, 0x01, 0x00, 0x06, 0x01,

        0x00, 0x07, 0x07, 0x01, 0x03, 0x77, 0x74, 0x30, 0x01, 0x00,

        0x09, 0x0D, 0x01, 0x02, 0x00, 0x41, 0x00, 0x0B, 0x00, 0x05,

        0x00, 0x00, 0x00, 0x01, 0x01, 0x0A, 0x01, 0x00,

    ])),

    { imports: {

        import_0_v3: f3,

        import_1_v0: f0,

    } });
FuzzerInjectionPoint(39);
    v17.exports;
FuzzerInjectionPoint(40);
    v13["p"]();
FuzzerInjectionPoint(41);
    const v21 = {

        get f() {
FuzzerInjectionPoint(43);
            return v17;
FuzzerInjectionPoint(44);
        },

    };
FuzzerInjectionPoint(46);
    return f3;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
const v22 = f3();
FuzzerInjectionPoint(49);
f3();
FuzzerInjectionPoint(50);
const v25 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(51);
function f26(a27, a28) {
FuzzerInjectionPoint(52);
    %OptimizeFunctionOnNextCall(v22);
FuzzerInjectionPoint(53);
    v22();
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
v25.toString = f26;
FuzzerInjectionPoint(56);
class C30 extends Set {

    [v25] = v25;

}