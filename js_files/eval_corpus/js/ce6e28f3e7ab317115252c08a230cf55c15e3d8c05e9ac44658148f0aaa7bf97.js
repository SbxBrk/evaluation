
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int16Array(1);
FuzzerInjectionPoint(2);
class C4 {

}
FuzzerInjectionPoint(4);
class C8 {

}
FuzzerInjectionPoint(6);
const v11 = new Set();
FuzzerInjectionPoint(7);
function f12() {
FuzzerInjectionPoint(8);
    v11[0];
FuzzerInjectionPoint(9);
    const v23 = {

        p(a15, a16) {
FuzzerInjectionPoint(11);
            let v17 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(12);
            function F18(a20, a21) {
FuzzerInjectionPoint(13);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
                this.c = a16;
FuzzerInjectionPoint(15);
                this.b = C4;
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            new F18();
FuzzerInjectionPoint(18);
            return v17;
FuzzerInjectionPoint(19);
        },

    };
FuzzerInjectionPoint(21);
    v23.p(f12);
FuzzerInjectionPoint(22);
    const v26 = v23["p"]();
FuzzerInjectionPoint(23);
    const v27 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(29);
    v26.dotAll;
FuzzerInjectionPoint(30);
    return f12;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
const v29 = f12();
FuzzerInjectionPoint(33);
f12();
FuzzerInjectionPoint(34);
const v31 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(35);
function f32(a33, a34) {
FuzzerInjectionPoint(36);
    %OptimizeFunctionOnNextCall(v29);
FuzzerInjectionPoint(37);
    v29();
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
v31.toString = f32;
FuzzerInjectionPoint(40);
class C36 extends Set {

    [v31] = v31;

    set e(a38) {
FuzzerInjectionPoint(43);
    }

}