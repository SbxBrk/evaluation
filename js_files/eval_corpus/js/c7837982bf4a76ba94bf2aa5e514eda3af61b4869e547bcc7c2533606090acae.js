
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v2 = this.Float16Array;

    const v4 = new v2(Uint32Array, Uint32Array, this, Uint32Array, this);

    function f5() {

        return f0;

    }

    function f6(a7, a8) {

        ({"buffer":f5,"byteOffset":Uint32Array,"length":a7,} = v4);

        const v9 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));

        return v2;

    }

    f6(f0, Uint32Array);

    return f0;

}

f0();

f0();

%OptimizeMaglevOnNextCall(f0);

f0();