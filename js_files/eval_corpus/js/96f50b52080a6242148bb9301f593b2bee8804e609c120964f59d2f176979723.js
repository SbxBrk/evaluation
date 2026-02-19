
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = -Infinity;
FuzzerInjectionPoint(2);
class C3 {

    get b() {
FuzzerInjectionPoint(4);
        let v7 = 917765107;
FuzzerInjectionPoint(5);
        Math.imul(++v7, Math);
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
new C3();
FuzzerInjectionPoint(9);
function f11() {
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
class C12 {

    constructor(a14, a15) {
FuzzerInjectionPoint(13);
        const v16 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));
FuzzerInjectionPoint(19);
    }

    static {
FuzzerInjectionPoint(21);
    }

}
FuzzerInjectionPoint(23);
function f18(a19, a20, a21, a22) {
FuzzerInjectionPoint(24);
    const v23 = {};
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f18();
FuzzerInjectionPoint(27);
function f30() {
FuzzerInjectionPoint(28);
    const v31 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(29);
    for (let v32 = 0; v32 < 5; v32++) {
FuzzerInjectionPoint(30);
        const v33 = v32 & v32;
FuzzerInjectionPoint(31);
        [v33,v33];
FuzzerInjectionPoint(32);
        function f35() {
FuzzerInjectionPoint(33);
        }
FuzzerInjectionPoint(34);
        class C36 extends f35 {

        }
FuzzerInjectionPoint(36);
        let v37;
FuzzerInjectionPoint(37);
        try { v37 = C36.call(129); } catch (e) {}
FuzzerInjectionPoint(38);
        try { new v37(); } catch (e) {}
FuzzerInjectionPoint(39);
        gc({ type: "minor" });
FuzzerInjectionPoint(40);
        const v43 = { ...C36 };
FuzzerInjectionPoint(41);
        v31.toString = f11;
FuzzerInjectionPoint(42);
        delete v1?.h;
FuzzerInjectionPoint(43);
        function f45() {
FuzzerInjectionPoint(44);
        }
FuzzerInjectionPoint(45);
    }
FuzzerInjectionPoint(46);
    return v31;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
f30();
FuzzerInjectionPoint(49);
f30();
FuzzerInjectionPoint(50);
%OptimizeMaglevOnNextCall(f30);
FuzzerInjectionPoint(51);
f30();