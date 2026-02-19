
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(7);
class C1 {

    constructor(a3, a4) {
FuzzerInjectionPoint(9);
        Symbol.for(Symbol.toStringTag.description);
FuzzerInjectionPoint(10);
        Symbol.for();
FuzzerInjectionPoint(11);
        gc({ execution: "async" });
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
const v14 = new C1(v0, v0);
FuzzerInjectionPoint(15);
const v15 = new C1(v0, v14);
FuzzerInjectionPoint(16);
const v33 = {

    toString(a17, a18, a19, a20) {
FuzzerInjectionPoint(18);
        function f21(a22, a23, a24, a25) {
FuzzerInjectionPoint(19);
            const v26 = a25 ?? a25;
FuzzerInjectionPoint(20);
            const v27 = v26 ?? v26;
FuzzerInjectionPoint(21);
            const v28 = { ...this };
FuzzerInjectionPoint(22);
            try { v28.readbuffer(v0, v26, a18, C1, v0); } catch (e) {}
FuzzerInjectionPoint(23);
            const v30 = v28.testRunner;
FuzzerInjectionPoint(24);
            let v31;
FuzzerInjectionPoint(25);
            try { v31 = v30.quit(v30, v27, v15, v30, v30); } catch (e) {}
FuzzerInjectionPoint(26);
            return v31;
FuzzerInjectionPoint(27);
        }
FuzzerInjectionPoint(28);
        f21.arguments = f21;
FuzzerInjectionPoint(29);
        f21(a19, a20, this, a17);
FuzzerInjectionPoint(30);
        return v0;
FuzzerInjectionPoint(31);
    },

};
FuzzerInjectionPoint(33);
v33.toString(v15);
FuzzerInjectionPoint(34);
class C35 {

}