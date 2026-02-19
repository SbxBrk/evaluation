
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
/.Rr\p{Nd}/dvs;
FuzzerInjectionPoint(2);
try {
FuzzerInjectionPoint(3);
const t0 = -2147483649;
FuzzerInjectionPoint(4);
t0();
FuzzerInjectionPoint(5);
} catch (e) {}
FuzzerInjectionPoint(6);
const v3 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(12);
class C4 {

    constructor(a6, a7) {
FuzzerInjectionPoint(14);
        const v9 = Symbol.toStringTag;
FuzzerInjectionPoint(15);
        Symbol.for();
FuzzerInjectionPoint(16);
        this[v9] = C4;
FuzzerInjectionPoint(17);
        gc({ execution: "async" });
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
new C4();
FuzzerInjectionPoint(21);
const v31 = {

    toString(a17, a18, a19, a20) {
FuzzerInjectionPoint(23);
        function f21(a22, a23, a24, a25) {
FuzzerInjectionPoint(24);
            a25 ?? a25;
FuzzerInjectionPoint(25);
            const v28 = ({ ...this }).testRunner;
FuzzerInjectionPoint(26);
            try { v28.quit(); } catch (e) {}
FuzzerInjectionPoint(27);
            return a25;
FuzzerInjectionPoint(28);
        }
FuzzerInjectionPoint(29);
        f21.arguments = f21;
FuzzerInjectionPoint(30);
        f21();
FuzzerInjectionPoint(31);
        return v3;
FuzzerInjectionPoint(32);
    },

};
FuzzerInjectionPoint(34);
v31.toString();
FuzzerInjectionPoint(35);
class C33 {

    static {
FuzzerInjectionPoint(37);
        const v35 = {};
FuzzerInjectionPoint(38);
    }

    [C4] = C4;

}