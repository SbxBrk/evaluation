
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
    const v11 = v10[105];
FuzzerInjectionPoint(14);
    const v12 = [65536,536870889,-51455,-30881,-9007199254740992,2];
FuzzerInjectionPoint(15);
    function f13() {
FuzzerInjectionPoint(16);
        const v16 = {

            valueOf() {
FuzzerInjectionPoint(18);
                const t0 = "dNd";
FuzzerInjectionPoint(19);
                t0[0] <<= v12;
FuzzerInjectionPoint(20);
                return "dNd";
FuzzerInjectionPoint(21);
            },

        };
FuzzerInjectionPoint(23);
        v16.valueOf();
FuzzerInjectionPoint(24);
        return v2;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    f13();
FuzzerInjectionPoint(27);
    function F19(a21, a22, a23) {
FuzzerInjectionPoint(28);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    const v24 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(36);
    function f26() {
FuzzerInjectionPoint(37);
        return v12;
FuzzerInjectionPoint(38);
    }
FuzzerInjectionPoint(39);
    Array.toString = f26;
FuzzerInjectionPoint(40);
    function f29(a30, a31) {
FuzzerInjectionPoint(41);
        return a30;
FuzzerInjectionPoint(42);
    }
FuzzerInjectionPoint(43);
    function f32() {
FuzzerInjectionPoint(44);
    }
FuzzerInjectionPoint(45);
    Object.defineProperty(f32, "toString", { writable: true, configurable: true, enumerable: true, value: f29 });
FuzzerInjectionPoint(46);
    function f33() {
FuzzerInjectionPoint(47);
    }
FuzzerInjectionPoint(48);
    f33();
FuzzerInjectionPoint(49);
    arguments[Symbol] = v24;
FuzzerInjectionPoint(50);
    try {
FuzzerInjectionPoint(51);
        v7.m(f29, f32, a4, v12);
FuzzerInjectionPoint(52);
    } catch(e36) {
FuzzerInjectionPoint(53);
    }
FuzzerInjectionPoint(54);
    const t57 = (-1856185337).constructor;
FuzzerInjectionPoint(55);
    t57(v6);
FuzzerInjectionPoint(56);
    new F19(v11);
FuzzerInjectionPoint(57);
    return v11;
FuzzerInjectionPoint(58);
}
FuzzerInjectionPoint(59);
f3(v1);
FuzzerInjectionPoint(60);
f3(v1);
FuzzerInjectionPoint(61);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(62);
f3(v2);