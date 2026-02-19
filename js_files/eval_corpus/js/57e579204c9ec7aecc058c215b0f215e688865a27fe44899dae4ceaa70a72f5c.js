
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C1 extends f0 {

}
FuzzerInjectionPoint(6);
function f2(a3) {
FuzzerInjectionPoint(7);
    const v4 = {};
FuzzerInjectionPoint(8);
    ("n").trim();
FuzzerInjectionPoint(9);
    function f11(a12, a13) {
FuzzerInjectionPoint(10);
        const v17 = {

            toString(a15, a16) {
FuzzerInjectionPoint(12);
                return this;
FuzzerInjectionPoint(13);
            },

            __proto__: "n",

            a: "536870887",

            ["function"]: a13,

            g: "12",

            h: v4,

        };
FuzzerInjectionPoint(20);
        return a12;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    f11();
FuzzerInjectionPoint(23);
    const v20 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x07,

        0x01, 0x60, 0x02, 0x6F, 0x6F, 0x01, 0x6F, 0x02, 0x18, 0x01,

        0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69,

        0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76, 0x31,

        0x31, 0x00, 0x00, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70,

        0x00, 0x0A, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x07,

        0x01, 0x03, 0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x0D, 0x01,

        0x02, 0x00, 0x41, 0x00, 0x0B, 0x00, 0x05, 0x00, 0x00, 0x00,

        0x00, 0x00, 0x0A, 0x01, 0x00,

    ])),

    { imports: {

        import_0_v11: f11,

    } });
FuzzerInjectionPoint(37);
    class C22 {

        m(a24, a25, a26, a27) {
FuzzerInjectionPoint(39);
        }

        [135.54224513105692] = -2147483647;

    }
FuzzerInjectionPoint(42);
    function f28(a29, a30, a31) {
FuzzerInjectionPoint(43);
        return a31;
FuzzerInjectionPoint(44);
    }
FuzzerInjectionPoint(45);
    f28();
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
f2(f2());
FuzzerInjectionPoint(48);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(49);
f2(f2);