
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
            return f3;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    function f11(a12, a13) {
FuzzerInjectionPoint(14);
        return a13;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    const v14 = v10[105];
FuzzerInjectionPoint(17);
    v14.constructor = f11;
FuzzerInjectionPoint(18);
    function F15(a17, a18, a19) {
FuzzerInjectionPoint(19);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    const v20 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(27);
    function f21() {
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    f21();
FuzzerInjectionPoint(30);
    function f25(a26, a27) {
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    function f28() {
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    Object.defineProperty(f28, "toString", { writable: true, configurable: true, enumerable: true, value: f25 });
FuzzerInjectionPoint(35);
    function f29() {
FuzzerInjectionPoint(36);
        return v2;
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
    f29();
FuzzerInjectionPoint(39);
    arguments[Symbol] = v20;
FuzzerInjectionPoint(40);
    try {
FuzzerInjectionPoint(41);
        v7.m(f21);
FuzzerInjectionPoint(42);
    } catch(e32) {
FuzzerInjectionPoint(43);
    }
FuzzerInjectionPoint(44);
    const t47 = (-1856185337).constructor;
FuzzerInjectionPoint(45);
    t47(v6);
FuzzerInjectionPoint(46);
    new F15(v14);
FuzzerInjectionPoint(47);
    return v10;
FuzzerInjectionPoint(48);
}
FuzzerInjectionPoint(49);
f3(v1);
FuzzerInjectionPoint(50);
f3(v1);
FuzzerInjectionPoint(51);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(52);
f3(v2);