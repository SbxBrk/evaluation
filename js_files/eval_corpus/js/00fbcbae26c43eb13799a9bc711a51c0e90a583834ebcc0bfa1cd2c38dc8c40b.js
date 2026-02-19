
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = /abc?/musg;
FuzzerInjectionPoint(2);
const v3 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    const v7 = a5.flags;
FuzzerInjectionPoint(5);
    const v8 = a5.flags;
FuzzerInjectionPoint(6);
    const v9 = { [-1856185337]: 10n, 105: a5 };
FuzzerInjectionPoint(7);
    function f10(a11, a12) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v13 = v9[105];
FuzzerInjectionPoint(10);
    class C14 {

    }
FuzzerInjectionPoint(12);
    v13.constructor = f10;
FuzzerInjectionPoint(13);
    function F15(a17, a18, a19) {
FuzzerInjectionPoint(14);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    const v20 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(22);
    function f21() {
FuzzerInjectionPoint(23);
        return C14;
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    function f24(a25, a26) {
FuzzerInjectionPoint(26);
        return -1856185337;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    function f27() {
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    Object.defineProperty(f27, "toString", { writable: true, configurable: true, enumerable: true, value: f24 });
FuzzerInjectionPoint(31);
    function f28() {
FuzzerInjectionPoint(32);
        return f4;
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    f28();
FuzzerInjectionPoint(35);
    arguments[Symbol] = v20;
FuzzerInjectionPoint(36);
    try {
FuzzerInjectionPoint(37);
        v8.m(f21);
FuzzerInjectionPoint(38);
    } catch(e31) {
FuzzerInjectionPoint(39);
    }
FuzzerInjectionPoint(40);
    const t43 = (-1856185337).constructor;
FuzzerInjectionPoint(41);
    t43(v7);
FuzzerInjectionPoint(42);
    new F15();
FuzzerInjectionPoint(43);
    return F15;
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
f4(v2);
FuzzerInjectionPoint(46);
f4(v2);
FuzzerInjectionPoint(47);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(48);
f4(v3);