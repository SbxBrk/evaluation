
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
new C2();
FuzzerInjectionPoint(4);
new Uint32Array();
FuzzerInjectionPoint(5);
function f10() {
FuzzerInjectionPoint(6);
    this.console;
FuzzerInjectionPoint(7);
    const v14 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x07, 0x01, 0x7E, 0x00, 0x42, 0x80, 0x7E, 0x0B, 0x07,

        0x07, 0x01, 0x03, 0x77, 0x67, 0x30, 0x03, 0x00, 0x09, 0x01,

        0x00, 0x0A, 0x01, 0x00,

    ])));
FuzzerInjectionPoint(14);
    class C16 {

    }
FuzzerInjectionPoint(16);
    new C16();
FuzzerInjectionPoint(17);
    Object.defineProperty(this, "e", { configurable: true, enumerable: true, value: C16 });
FuzzerInjectionPoint(18);
    Object.defineProperty(this, "e", { enumerable: true, get: f10, set: f10 });
FuzzerInjectionPoint(19);
    [348.8277428642059];
FuzzerInjectionPoint(20);
    [-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2];
FuzzerInjectionPoint(21);
    [-29098,-59752380,97020319,2147483648,16,52260,9007199254740991,-10];
FuzzerInjectionPoint(22);
    function f28() {
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    f28.arguments;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f10();
FuzzerInjectionPoint(27);
f10();