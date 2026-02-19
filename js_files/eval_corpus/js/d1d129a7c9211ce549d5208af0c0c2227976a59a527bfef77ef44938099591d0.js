
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    const v1 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([
FuzzerInjectionPoint(3);
        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,
FuzzerInjectionPoint(4);
        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,
FuzzerInjectionPoint(5);
        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,
FuzzerInjectionPoint(6);
        0x01, 0x00,
FuzzerInjectionPoint(7);
    ])));
FuzzerInjectionPoint(8);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(9);
`;
FuzzerInjectionPoint(10);
const t13 = JSON.stringify;
FuzzerInjectionPoint(11);
t13(v0, JSON);
FuzzerInjectionPoint(12);