
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
const v5 = new Set();
FuzzerInjectionPoint(4);
function f6() {
FuzzerInjectionPoint(5);
    try {
FuzzerInjectionPoint(6);
        Set.delete(f6);
FuzzerInjectionPoint(7);
    } catch(e8) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    let [v9] = v5;
FuzzerInjectionPoint(10);
    const v14 = {

        p(a11, a12) {
FuzzerInjectionPoint(12);
            let v13 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(13);
            return v13;
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    let v15;
FuzzerInjectionPoint(17);
    try { v15 = v14.p(f6, 1073741824); } catch (e) {}
FuzzerInjectionPoint(18);
    Array();
FuzzerInjectionPoint(19);
    function f19(a20) {
FuzzerInjectionPoint(20);
        Math.imul(v14);
FuzzerInjectionPoint(21);
        return v9;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    const v23 = [v15,1000000.0,"p",C2,v15];
FuzzerInjectionPoint(24);
    [v5,1073741824,419.3893268141735,[v15]];
FuzzerInjectionPoint(25);
    v23[128] = v14;
FuzzerInjectionPoint(26);
    const v26 = v14["p"]("p");
FuzzerInjectionPoint(27);
    try { v26.valueOf(); } catch (e) {}
FuzzerInjectionPoint(28);
    function f28() {
FuzzerInjectionPoint(29);
        return f28;
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    f28();
FuzzerInjectionPoint(32);
    const v30 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(38);
    v30.exports;
FuzzerInjectionPoint(39);
    const v32 = v26.dotAll;
FuzzerInjectionPoint(40);
    Int16Array.constructor;
FuzzerInjectionPoint(41);
    v32 ?? v32;
FuzzerInjectionPoint(42);
    const v37 = {

        get f() {
FuzzerInjectionPoint(44);
        },

    };
FuzzerInjectionPoint(46);
    return f6;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
const v38 = f6();
FuzzerInjectionPoint(49);
f6();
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