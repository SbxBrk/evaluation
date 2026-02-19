
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = gc();

function f4() {

    function f5() {

        return f4;

    }

    function f6(a7, a8) {

        a8(f4, f5, f6, v3);

        return gc;

    }

    const v11 = new Promise(f6);

    function f12(a13, a14) {

        return gc;

    }

    v11.then(f12, f5);

    return v11;

}

const v20 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

    0x03, 0x60, 0x00, 0x01, 0x6F, 0x60, 0x01, 0x6F, 0x01, 0x6F,

    0x60, 0x01, 0x7C, 0x00, 0x02, 0x2D, 0x02, 0x07, 0x69, 0x6D,

    0x70, 0x6F, 0x72, 0x74, 0x73, 0x0B, 0x69, 0x6D, 0x70, 0x6F,

    0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76, 0x34, 0x00, 0x00, 0x07,

    0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0B, 0x69, 0x6D,

    0x70, 0x6F, 0x72, 0x74, 0x5F, 0x31, 0x5F, 0x76, 0x30, 0x00,

    0x01, 0x03, 0x02, 0x01, 0x02, 0x04, 0x01, 0x00, 0x05, 0x01,

    0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01, 0x02, 0x77, 0x30,

    0x00, 0x02, 0x09, 0x01, 0x00, 0x0A, 0x12, 0x01, 0x10, 0x02,

    0x01, 0x6F, 0x01, 0x6F, 0x10, 0x00, 0x21, 0x01, 0x20, 0x01,

    0x10, 0x01, 0x21, 0x02, 0x0B,

])),

{ imports: {

    import_0_v4: f4,

    import_1_v0: Date,

} });

v20.exports.w0(gc);

new Uint32Array(7);

new Int32Array(512);

function f29(a30, a31, a32) {

    const v34 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];

    [6.240081298751583e+307,183159.52351184934,-176.21701552695242,Infinity,-8.781520481101143,3.0,NaN,249312.32101403363];

    const v36 = [-1.0];

    Array.fromAsync(v36).finally();

    [536870912,4];

    const v42 = Math.log2(45324);

    function f43(a44, a45, a46) {

        a44.g = a31;

        a44.e = a44;

        function f48(a49, a50, a51) {

            a51--;

            const v53 = { ...Int32Array };

            v53.b = v53;

            return Array;

        }

        f48.d = f48;

        const t62 = f48(a30, f43, v42);

        t62(Int32Array);

        return a44;

    }

    function f56() {

        return a31;

    }

    function f57() {

        return f57;

    }

    function f58(a59) {

        return a59;

    }

    for (let v61 = 0; v61 < 5; v61++) {

        v61 < 5;

        v36 != a31;

        v61++;

    }

    Object.defineProperty(f43, "g", { get: f56, set: f58 });

    f43(f43);

    f43(v34);

    return f29;

}

f29.call(f29, f29, f29);

f29();

%OptimizeFunctionOnNextCall(f29);