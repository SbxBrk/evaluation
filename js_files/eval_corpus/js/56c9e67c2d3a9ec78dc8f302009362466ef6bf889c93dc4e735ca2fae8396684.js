
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
const v3 = new C2();
FuzzerInjectionPoint(4);
const v6 = new Set();
FuzzerInjectionPoint(5);
function f7() {
FuzzerInjectionPoint(6);
    try {
FuzzerInjectionPoint(7);
        Set.delete(f7);
FuzzerInjectionPoint(8);
    } catch(e9) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    let [v10] = v6;
FuzzerInjectionPoint(11);
    const v16 = {

        p(a12, a13) {
FuzzerInjectionPoint(13);
            v3[0];
FuzzerInjectionPoint(14);
            let v15 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(15);
            return v15;
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    let v17;
FuzzerInjectionPoint(19);
    try { v17 = v16.p(f7, 1073741824); } catch (e) {}
FuzzerInjectionPoint(20);
    const v19 = [v17,1000000.0,"p",v3,v17];
FuzzerInjectionPoint(21);
    [v6,1073741824,419.3893268141735,[v17]];
FuzzerInjectionPoint(22);
    v19[128] = v16;
FuzzerInjectionPoint(23);
    const v22 = v16["p"]("p");
FuzzerInjectionPoint(24);
    try { v22.valueOf(); } catch (e) {}
FuzzerInjectionPoint(25);
    const v24 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(31);
    v24.exports;
FuzzerInjectionPoint(32);
    const v26 = v22.dotAll;
FuzzerInjectionPoint(33);
    v26 ?? v26;
FuzzerInjectionPoint(34);
    const v29 = {

        get f() {
FuzzerInjectionPoint(36);
            return this;
FuzzerInjectionPoint(37);
        },

    };
FuzzerInjectionPoint(39);
    return f7;
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
const v30 = f7();
FuzzerInjectionPoint(42);
f7();
FuzzerInjectionPoint(43);
const v32 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(44);
function f33(a34, a35) {
FuzzerInjectionPoint(45);
    %OptimizeFunctionOnNextCall(v30);
FuzzerInjectionPoint(46);
    v30();
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
v32.toString = f33;
FuzzerInjectionPoint(49);
class C37 extends Set {

    [v32] = v32;

}