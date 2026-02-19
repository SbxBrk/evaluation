
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[536870912,8,65537,-2051881740];
FuzzerInjectionPoint(2);
for (let v1 = 0; v1 < 250; v1++) {
FuzzerInjectionPoint(3);
    let v2 = new WebAssembly.Memory({ initial: 2, address: 'i32' });
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v3 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(11);
v3.exports;
FuzzerInjectionPoint(12);
typeof 8;