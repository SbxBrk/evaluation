
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    toString(a4, a5) {
FuzzerInjectionPoint(3);
        super.trimEnd();
FuzzerInjectionPoint(4);
        return a4;
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
new C2();
FuzzerInjectionPoint(8);
const v9 = new C2();
FuzzerInjectionPoint(9);
class C15 {

}
FuzzerInjectionPoint(11);
const v16 = new C15();
FuzzerInjectionPoint(12);
const v19 = new Set();
FuzzerInjectionPoint(13);
function f20() {
FuzzerInjectionPoint(14);
    try {
FuzzerInjectionPoint(15);
        Set.delete(f20);
FuzzerInjectionPoint(16);
    } catch(e22) {
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    let [v23] = v19;
FuzzerInjectionPoint(19);
    const v36 = {

        p(a25, a26) {
FuzzerInjectionPoint(21);
            v16[0];
FuzzerInjectionPoint(22);
            let v28 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(23);
            super["size"] = "size";
FuzzerInjectionPoint(24);
            function F29(a31, a32) {
FuzzerInjectionPoint(25);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(26);
                this.c = a26;
FuzzerInjectionPoint(27);
                this.b = v9;
FuzzerInjectionPoint(28);
            }
FuzzerInjectionPoint(29);
            new F29("bigint");
FuzzerInjectionPoint(30);
            new F29("bigint", "size");
FuzzerInjectionPoint(31);
            new F29(v23, "toTimeString");
FuzzerInjectionPoint(32);
            return v28;
FuzzerInjectionPoint(33);
        },

    };
FuzzerInjectionPoint(35);
    let v37;
FuzzerInjectionPoint(36);
    try { v37 = v36.p(f20, 1073741824); } catch (e) {}
FuzzerInjectionPoint(37);
    const v39 = [v37,1000000.0,"p",v16,v37];
FuzzerInjectionPoint(38);
    [v19,1073741824,419.3893268141735,[v37]];
FuzzerInjectionPoint(39);
    v39[128] = v36;
FuzzerInjectionPoint(40);
    const v42 = v36["p"]("p");
FuzzerInjectionPoint(41);
    v42.valueOf();
FuzzerInjectionPoint(42);
    const v44 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(48);
    v44.exports;
FuzzerInjectionPoint(49);
    const v46 = v42.dotAll;
FuzzerInjectionPoint(50);
    v46 ?? v46;
FuzzerInjectionPoint(51);
    const v48 = {};
FuzzerInjectionPoint(52);
    return f20;
FuzzerInjectionPoint(53);
}
FuzzerInjectionPoint(54);
const v49 = f20();
FuzzerInjectionPoint(55);
f20();
FuzzerInjectionPoint(56);
const v51 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(57);
function f52(a53, a54) {
FuzzerInjectionPoint(58);
    %OptimizeFunctionOnNextCall(v49);
FuzzerInjectionPoint(59);
    v49();
FuzzerInjectionPoint(60);
}
FuzzerInjectionPoint(61);
v51.toString = f52;
FuzzerInjectionPoint(62);
class C56 extends Set {

    [v51] = v51;

}