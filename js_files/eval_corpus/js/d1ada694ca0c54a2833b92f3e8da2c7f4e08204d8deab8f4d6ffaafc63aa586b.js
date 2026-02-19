
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    BigInt64Array(7);

    class C8 {

        1120 = -536870912;

        get b() {

            const v10 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                0x01, 0x00,

            ])));

        }

        256;

        #f = -536870912;

        static #e;

        d;

        static 8;

        #c;

        165;

        129;

        f;

    }

    C8[8] = C8;

    const v11 = C8();

    const v13 = new Map();

    v13.set(v13, v11);

    let v16 = new WebAssembly.Global({ value: "i32", mutable: false }, 57820);

    const v18 = /abc?/musg;

    const v19 = /ab\b\d\bcd/mvsgi;

    function f20(a21, a22) {

        const v23 = undefined.flags;

        v23 == v23;

        return a22;

    }

    f20(4085n);

    f20(v18);

    %OptimizeMaglevOnNextCall(f20);

    f20(v19);

    const v28 = %WasmStruct();

}

new Worker(f0, { type: "function" });