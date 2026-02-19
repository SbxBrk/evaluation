
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.f = -5;
FuzzerInjectionPoint(4);
    this.d = F0;
FuzzerInjectionPoint(5);
    this.e = -5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v3 = new F0();
FuzzerInjectionPoint(8);
new F0();
FuzzerInjectionPoint(9);
const v5 = new F0();
FuzzerInjectionPoint(10);
const v9 = (-44341)[v5];
FuzzerInjectionPoint(11);
let h = -44341;
FuzzerInjectionPoint(12);
const v11 = v3.d;
FuzzerInjectionPoint(13);
let v12;
FuzzerInjectionPoint(14);
try { v12 = v9.setUint16(-44341, h, 16); } catch (e) {}
FuzzerInjectionPoint(15);
v11[6] = v12;
FuzzerInjectionPoint(16);
/a(?=bbb|bb)c/mvgi;
FuzzerInjectionPoint(17);
/qT[\d-\d]/mdgiy;
FuzzerInjectionPoint(18);
const v15 = /[2g4]/mudsgi;
FuzzerInjectionPoint(19);
const v17 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(25);
const v18 = { a: 9772, e: v15 };
FuzzerInjectionPoint(26);
gc({});