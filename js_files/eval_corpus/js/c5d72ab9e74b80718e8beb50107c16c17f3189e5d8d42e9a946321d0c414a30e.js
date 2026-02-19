
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
gc();
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    return gc;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const t4 = [431779.9503099497,-1000.0,1.7976931348623157e+308,0.0,-5.825993659445466,2.0,-414904.2376400938,-475198.3239540403];
FuzzerInjectionPoint(6);
t4[Symbol] = f2;
FuzzerInjectionPoint(7);
/Jabc|def/mdsgy;
FuzzerInjectionPoint(8);
try {
FuzzerInjectionPoint(9);
    const v7 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(15);
    function f8() {
FuzzerInjectionPoint(16);
        return f8;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    Object.defineProperty(v7, "findLastIndex", { writable: true, configurable: true, enumerable: true, get: f8 });
FuzzerInjectionPoint(19);
} catch(e9) {
FuzzerInjectionPoint(20);
    e9.stack;
FuzzerInjectionPoint(21);
}