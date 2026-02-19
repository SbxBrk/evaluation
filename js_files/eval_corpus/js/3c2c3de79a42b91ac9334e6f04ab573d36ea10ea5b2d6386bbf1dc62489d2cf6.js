
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

}

const v3 = new Uint8ClampedArray(3688);

127 & 127;

f0();

%PrepareFunctionForOptimization(f0);

let v11 = 9;

function f13() {

    const v15 = new Float32Array(Float64Array);

    v15[1];

    v11 = -9007199254740991;

    v15[1];

    return Float32Array;

}

f13();

f13();

%OptimizeMaglevOnNextCall(f13);

f13();

f0();

const v22 = f0();

v22 ?? v22;

%OptimizeFunctionOnNextCall(f0);

f0();

new Int32Array(239);

const v33 = new Uint8ClampedArray(4);

new BigInt64Array(1000);

/\ud808\udf45*/mdvs;

v33.length = 140;

const v40 = new Int32Array(5);

new Float64Array(5);

function f43() {

    const v46 = { __proto__: "P" };

}

f43[Symbol.search] = f43;

const v49 = [-5.725933889588806e+307,-365.12833680858887,NaN,-1.7976931348623157e+308];

[-116719.70005562599,-1000000000.0];

class C51 {

}

new C51(f43);

const v53 = new Float64Array();

const v57 = { __proto__: v49, f: f43, h: v49, e: Symbol };

let v58 = 536870889n + 64n;

const v59 = [-58284,14,-1073741824,7947,-1,255];

class C60 {

}

for (let i = 0; i < 25; i++) {

    const v61 = v59.toSpliced();

    function F62(a64, a65, a66) {

        if (!new.target) { throw 'must be called with new'; }

        const v67 = a66?.entries;

        try { new v67(Uint32Array, v58, 257, v67, v53); } catch (e) {}

        v40.entries();

        v58 = 64n;

        this.c = v61;

    }

    new F62();

    new F62(C60, v61);

    new Uint8Array(512);

    new Int16Array(129);

}

class C80 extends C51 {

}

new C80();

new BigInt64Array(0);

const v85 = v3.__proto__;

try { v85.at(3688); } catch (e) {}

const v87 = %WasmArray();

const v91 = new BigInt64Array(638781084, 638781084);

v91[589159951];

let v93 = new WebAssembly.Global({ value: "f64", mutable: false }, -2.2250738585072014e-308);

function f94() {

    return v91;

}

function F95(a97, a98) {

    if (!new.target) { throw 'must be called with new'; }

    const v107 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0D,

        0x02, 0x60, 0x00, 0x01, 0x6F, 0x60, 0x05, 0x7D, 0x7F, 0x7F,

        0x7C, 0x7F, 0x00, 0x02, 0x30, 0x02, 0x07, 0x69, 0x6D, 0x70,

        0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72,

        0x74, 0x5F, 0x30, 0x5F, 0x76, 0x39, 0x34, 0x00, 0x00, 0x07,

        0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D,

        0x70, 0x6F, 0x72, 0x74, 0x5F, 0x31, 0x5F, 0x76, 0x39, 0x33,

        0x03, 0x7C, 0x00, 0x03, 0x02, 0x01, 0x01, 0x04, 0x01, 0x00,

        0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x0C, 0x02, 0x02,

        0x77, 0x30, 0x00, 0x01, 0x03, 0x77, 0x67, 0x30, 0x03, 0x00,

        0x09, 0x01, 0x00, 0x0A, 0x10, 0x01, 0x0E, 0x02, 0x01, 0x6F,

        0x01, 0x7C, 0x10, 0x00, 0x21, 0x05, 0x23, 0x00, 0x21, 0x06,

        0x0B,

    ])),

    { imports: {

        import_0_v94: f94,

        import_1_v93: v93,

    } });

    const v109 = v107.exports.w0();

    v109 ?? v109;

}

const v111 = new F95();

const v112 = v111?.constructor;

try { new v112(v111, v111); } catch (e) {}