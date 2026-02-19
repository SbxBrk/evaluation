
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];

const v9 = new Int16Array(177);

const v12 = new Uint32Array(14);

const v13 = %WasmStruct();

function f14() {

    const v16 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

        0x01, 0x60, 0x00, 0x00, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01,

        0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

        0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x04,

        0x01, 0x02, 0x00, 0x0B,

    ])));

    const v17 = v16.exports;

    v17.w0(v17, v17);

    return v17;

}

f14();

f14();

gc();

const v25 = new Uint8ClampedArray(7);

function f26() {

    ([-1.7976931348623157e+308,3.9057291015670597,-2.0,8.967077158478727,-372963.5471694883,-1000000.0,-953.4816129683481,-510052.8882779016,1000000000000.0,-0.8199139420072488])[2] >> -38163;

    return -38163;

}

f26();

function f32(a33, a34, a35) {

    v9.buffer |= 7;

    v12.length = 1073741825;

    return a33;

}

f32(127, v13, v25);

f26();

%OptimizeMaglevOnNextCall(f26);

f26();