
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /abc?/musg;
FuzzerInjectionPoint(2);
const v2 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    const v6 = a4.flags;
FuzzerInjectionPoint(5);
    const v7 = a4.flags;
FuzzerInjectionPoint(6);
    const v10 = {

        105: a4,

        p(a9) {
FuzzerInjectionPoint(9);
            super.d ||= a9;
FuzzerInjectionPoint(10);
            return a9;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    const v11 = v10[105];
FuzzerInjectionPoint(14);
    const v12 = v11.constructor;
FuzzerInjectionPoint(15);
    const v13 = v12[0];
FuzzerInjectionPoint(16);
    const v14 = new v12(v10);
FuzzerInjectionPoint(17);
    function F15(a17, a18, a19) {
FuzzerInjectionPoint(18);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    try { v13["m"](v14); } catch (e) {}
FuzzerInjectionPoint(21);
    const v22 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(27);
    const v23 = v22.exports;
FuzzerInjectionPoint(28);
    function f26(a27, a28) {
FuzzerInjectionPoint(29);
        return arguments;
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    function f29() {
FuzzerInjectionPoint(32);
        return v22;
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    Object.defineProperty(f29, "toString", { writable: true, configurable: true, enumerable: true, value: f26 });
FuzzerInjectionPoint(35);
    function f30() {
FuzzerInjectionPoint(36);
        return arguments;
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
    f30();
FuzzerInjectionPoint(39);
    arguments[Symbol] = v22;
FuzzerInjectionPoint(40);
    try {
FuzzerInjectionPoint(41);
        v7.m("m", v23);
FuzzerInjectionPoint(42);
    } catch(e33) {
FuzzerInjectionPoint(43);
    }
FuzzerInjectionPoint(44);
    const t47 = (-1856185337).constructor;
FuzzerInjectionPoint(45);
    t47(v6);
FuzzerInjectionPoint(46);
    new F15(v11);
FuzzerInjectionPoint(47);
    return v12;
FuzzerInjectionPoint(48);
}
FuzzerInjectionPoint(49);
const v37 = v1.__proto__;
FuzzerInjectionPoint(50);
f3(v37);
FuzzerInjectionPoint(51);
f3(v37);
FuzzerInjectionPoint(52);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(53);
f3(v2);