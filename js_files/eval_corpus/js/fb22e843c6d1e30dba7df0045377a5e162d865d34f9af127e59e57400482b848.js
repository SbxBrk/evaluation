
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    a2 + a2;

    let v5 = new WebAssembly.Global({ value: "i32", mutable: false }, -11);

    const v6 = %WasmStruct();

    let v7 = 915584843;

    v7--;

    const v9 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));

    const v11 = Symbol.toPrimitive;

    const v12 = [-984974734,9007199254740990,38894,-1256068719,943419048,-47051,15,1588528463,6,-31135];

    function f13() {

        for (const v14 in v11) {

        }

    }

    v12.constructor = f13;

    const v17 = new Uint8ClampedArray(1254);

    for (const v18 of v17) {

        const v19 = v12.constructor;

        v19(v19);

        function F21(a23, a24, a25) {

            if (!new.target) { throw 'must be called with new'; }

        }

    }

    return 1254;

}

const v28 = { type: "function" };

const v29 = new Worker(f0, v28);

v29.getMessage("function", v29, v28, v29);