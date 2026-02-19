
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8Array();
FuzzerInjectionPoint(2);
function F2() {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function* f5(a6, a7, a8) {
FuzzerInjectionPoint(6);
    const v9 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(12);
    delete v1.e;
FuzzerInjectionPoint(13);
    for (let i13 = 0, i14 = 10;

        i13;

        (() => {
FuzzerInjectionPoint(16);
            try { F2.setUTCHours(a7, i13, F2, false, a8); } catch (e) {}
FuzzerInjectionPoint(17);
        })()) {
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    return a7;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f5(v1, Uint8Array, f5(v1, false, Uint8Array));
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(23);
f5();