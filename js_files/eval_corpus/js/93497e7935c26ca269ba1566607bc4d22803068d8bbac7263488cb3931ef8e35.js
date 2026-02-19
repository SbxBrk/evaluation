
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    constructor(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
        this[5] = this;
FuzzerInjectionPoint(4);
        a6 << a6;
FuzzerInjectionPoint(5);
        a4--;
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
new C2(512n, 512n, 512n);
FuzzerInjectionPoint(9);
new C2(-9007199254740992n);
FuzzerInjectionPoint(10);
class C12 {

    4294967296;

}
FuzzerInjectionPoint(13);
C12.bind().name;
FuzzerInjectionPoint(14);
const v15 = new C12();
FuzzerInjectionPoint(15);
v15[4294967296];
FuzzerInjectionPoint(16);
([4096,512,2,54689,-28003,-5]).pop();
FuzzerInjectionPoint(17);
const v20 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x08, 0x01, 0x7F, 0x00, 0x41, 0xAA, 0x87, 0x7E, 0x0B,

    0x07, 0x07, 0x01, 0x03, 0x77, 0x67, 0x30, 0x03, 0x00, 0x09,

    0x01, 0x00, 0x0A, 0x01, 0x00,

])));