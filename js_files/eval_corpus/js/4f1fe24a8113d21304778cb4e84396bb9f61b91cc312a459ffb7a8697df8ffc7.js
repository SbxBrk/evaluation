
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
const v5 = new Set();
FuzzerInjectionPoint(4);
function f6() {
FuzzerInjectionPoint(5);
    const v7 = {};
FuzzerInjectionPoint(6);
    v7.h = C3;
FuzzerInjectionPoint(7);
    const v8 = {};
FuzzerInjectionPoint(8);
    v8.h = C3;
FuzzerInjectionPoint(9);
    v8.c = 3649;
FuzzerInjectionPoint(10);
    v8.g = 3649;
FuzzerInjectionPoint(11);
    try {
FuzzerInjectionPoint(12);
        Set.delete();
FuzzerInjectionPoint(13);
    } catch(e10) {
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    let [v11] = v5;
FuzzerInjectionPoint(16);
    const v23 = {

        m(a13, a14, a15, a16) {
FuzzerInjectionPoint(18);
            v7.has();
FuzzerInjectionPoint(19);
            return v8;
FuzzerInjectionPoint(20);
        },

        p(a19, a20) {
FuzzerInjectionPoint(22);
            C3[0];
FuzzerInjectionPoint(23);
            let v22 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(24);
        },

    };
FuzzerInjectionPoint(26);
    v23.p();
FuzzerInjectionPoint(27);
    const t25 = 1000000.0;
FuzzerInjectionPoint(28);
    t25[128] = v23;
FuzzerInjectionPoint(29);
    v23["p"]();
FuzzerInjectionPoint(30);
    v8 << 3649;
FuzzerInjectionPoint(31);
    const t28 = 0;
FuzzerInjectionPoint(32);
    delete t28.length;
FuzzerInjectionPoint(33);
    const v29 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(39);
    const v31 = {

        get f() {
FuzzerInjectionPoint(41);
            return C3;
FuzzerInjectionPoint(42);
        },

    };
FuzzerInjectionPoint(44);
    return f6;
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
const v32 = f6();
FuzzerInjectionPoint(47);
Reflect.construct(f6, [3649,3649,3649,3649,3649]);
FuzzerInjectionPoint(48);
const v36 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(49);
function f37(a38, a39) {
FuzzerInjectionPoint(50);
    %OptimizeFunctionOnNextCall(v32);
FuzzerInjectionPoint(51);
    v32();
FuzzerInjectionPoint(52);
    return 3649;
FuzzerInjectionPoint(53);
}
FuzzerInjectionPoint(54);
v36.toString = f37;
FuzzerInjectionPoint(55);
class C41 extends Set {

    [v36] = v36;

}