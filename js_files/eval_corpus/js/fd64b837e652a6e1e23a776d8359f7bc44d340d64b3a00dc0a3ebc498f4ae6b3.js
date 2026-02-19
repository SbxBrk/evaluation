
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v3 = new Set();
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    let [v5] = v3;
FuzzerInjectionPoint(6);
    const v11 = {

        p(a7, a8) {
FuzzerInjectionPoint(8);
            a8[0];
FuzzerInjectionPoint(9);
            let v10 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(10);
            return v10;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    let v12;
FuzzerInjectionPoint(14);
    try { v12 = v11.p(); } catch (e) {}
FuzzerInjectionPoint(15);
    const v14 = [v12,1000000.0,"p",C1,v12];
FuzzerInjectionPoint(16);
    [v12];
FuzzerInjectionPoint(17);
    v14[128] = v11;
FuzzerInjectionPoint(18);
    const v16 = v11["p"]("p", "p");
FuzzerInjectionPoint(19);
    v16.valueOf(v16);
FuzzerInjectionPoint(20);
    const v18 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(26);
    const v20 = {

        get f() {
FuzzerInjectionPoint(28);
        },

    };
FuzzerInjectionPoint(30);
    return f4;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
const v21 = f4();
FuzzerInjectionPoint(33);
f4();
FuzzerInjectionPoint(34);
const v23 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(35);
function f24(a25, a26) {
FuzzerInjectionPoint(36);
    %OptimizeFunctionOnNextCall(v21);
FuzzerInjectionPoint(37);
    v21();
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
v23.toString = f24;
FuzzerInjectionPoint(40);
class C28 extends Set {

    [v23] = v23;

}