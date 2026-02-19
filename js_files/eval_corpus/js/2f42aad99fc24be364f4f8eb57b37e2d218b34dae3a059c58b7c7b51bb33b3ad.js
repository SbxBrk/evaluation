
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function* f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v4 = WebAssembly.JSTag;
FuzzerInjectionPoint(3);
    let v5 = new WebAssembly.Tag({parameters: ["f32", "f64", "f64", "f32", "i32", "f64", "f32"]});
FuzzerInjectionPoint(4);
    const v6 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(10);
    await -9007199254740991;
FuzzerInjectionPoint(11);
    yield* a3;
FuzzerInjectionPoint(12);
    return a1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v9 = f0(f0, f0, f0);
FuzzerInjectionPoint(15);
const v10 = f0(v9, v9, f0);
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(17);
f0(v10, v9, v9);