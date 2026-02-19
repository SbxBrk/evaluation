
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
class C5 {

}
FuzzerInjectionPoint(6);
const v6 = new C5();
FuzzerInjectionPoint(7);
Set.delete = "findLastIndex";
FuzzerInjectionPoint(8);
const v9 = new Set();
FuzzerInjectionPoint(9);
function f10() {
FuzzerInjectionPoint(10);
    try {
FuzzerInjectionPoint(11);
        Set.delete();
FuzzerInjectionPoint(12);
    } catch(e12) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    let [v13] = v9;
FuzzerInjectionPoint(15);
    const v26 = {

        p(a15, a16) {
FuzzerInjectionPoint(17);
            v6[0];
FuzzerInjectionPoint(18);
            let v18 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(19);
            super["size"] = "size";
FuzzerInjectionPoint(20);
            function F19(a21, a22) {
FuzzerInjectionPoint(21);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(22);
                this.c = a16;
FuzzerInjectionPoint(23);
                this.b = v2;
FuzzerInjectionPoint(24);
            }
FuzzerInjectionPoint(25);
            new F19(a15, a15);
FuzzerInjectionPoint(26);
            new F19();
FuzzerInjectionPoint(27);
            new F19(v13);
FuzzerInjectionPoint(28);
            return v18;
FuzzerInjectionPoint(29);
        },

    };
FuzzerInjectionPoint(31);
    let v27;
FuzzerInjectionPoint(32);
    try { v27 = v26.p(f10, 1073741824); } catch (e) {}
FuzzerInjectionPoint(33);
    const v29 = [v27,1000000.0,"p",v6];
FuzzerInjectionPoint(34);
    [v9,1073741824];
FuzzerInjectionPoint(35);
    v29[128] = v26;
FuzzerInjectionPoint(36);
    v26["p"]().valueOf();
FuzzerInjectionPoint(37);
    const v33 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(43);
    v33.exports;
FuzzerInjectionPoint(44);
    return f10;
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
const v35 = f10();
FuzzerInjectionPoint(47);
f10();
FuzzerInjectionPoint(48);
const v37 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(49);
function f38(a39, a40) {
FuzzerInjectionPoint(50);
    %OptimizeFunctionOnNextCall(v35);
FuzzerInjectionPoint(51);
    v35();
FuzzerInjectionPoint(52);
    return a40;
FuzzerInjectionPoint(53);
}
FuzzerInjectionPoint(54);
v37.toString = f38;
FuzzerInjectionPoint(55);
class C42 extends Set {

    [v37] = v37;

}