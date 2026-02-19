
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int8Array(435409343);
FuzzerInjectionPoint(2);
const v4 = new BigUint64Array();
FuzzerInjectionPoint(3);
function f5() {
FuzzerInjectionPoint(4);
    const v6 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(10);
    v4.__proto__;
FuzzerInjectionPoint(11);
    const v8 = [11,-46062,11,8402];
FuzzerInjectionPoint(12);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(13);
        v8[v9];
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f5();
FuzzerInjectionPoint(17);
f5();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(19);
f5();