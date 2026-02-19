
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    return f3;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4(a5, a6) {
FuzzerInjectionPoint(5);
    try {
FuzzerInjectionPoint(6);
        ({"buffer":f3,"byteOffset":Uint32Array,"length":a5,} = BigUint64Array);
FuzzerInjectionPoint(7);
        ({"length":a5,} = "message");
FuzzerInjectionPoint(8);
        const v15 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0C,

            0x01, 0x60, 0x07, 0x7C, 0x7C, 0x7F, 0x7C, 0x7F, 0x7C, 0x7D,

            0x01, 0x7E, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05,

            0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01, 0x02, 0x77,

            0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x04, 0x01, 0x02,

            0x00, 0x0B,

        ])));
FuzzerInjectionPoint(16);
    } catch(e16) {
FuzzerInjectionPoint(17);
        const v18 = {

            get f() {
FuzzerInjectionPoint(19);
                return f4;
FuzzerInjectionPoint(20);
            },

        };
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    return f3;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f4();
FuzzerInjectionPoint(26);
f4();
FuzzerInjectionPoint(27);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(28);
f4();