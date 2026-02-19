
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x09,

    0x02, 0x60, 0x01, 0x7E, 0x01, 0x6F, 0x60, 0x00, 0x00, 0x02,

    0x17, 0x01, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73,

    0x0B, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F,

    0x76, 0x31, 0x00, 0x00, 0x03, 0x02, 0x01, 0x01, 0x04, 0x01,

    0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

    0x02, 0x77, 0x30, 0x00, 0x01, 0x09, 0x01, 0x00, 0x0A, 0x16,

    0x01, 0x14, 0x02, 0x01, 0x7E, 0x01, 0x6F, 0x42, 0x81, 0x80,

    0x80, 0x80, 0x04, 0x21, 0x00, 0x20, 0x00, 0x10, 0x00, 0x21,

    0x01, 0x0B,

])),

{ imports: {

    import_0_v1: Symbol,

} });

new Float32Array(2907);

const v10 = new Float64Array(2451);

const v13 = new Int8Array(1433);

function f14(a15, a16, a17) {

    function f18(a19, a20, a21) {

        const v24 = Math.trunc(919.693554240861);

        v24 * v24;

        return 919.693554240861;

    }

    const v26 = a17?.[Int8Array];

    try { v5.acosh(v26, Float32Array, v26, f18, f18); } catch (e) {}

    f18();

    const v50 = {

        d: Float64Array,

        a: v13,

        [2907]: 2451,

        f: Float64Array,

        n(a33, a34, a35, a36) {

            a34 + v13;

            var f = a34;

            try {

                super.e = v10;

                v26 <= a33 ? v26 : a33;

                const v45 = new ArrayBuffer(5, { maxByteLength: 5 });

                new Float64Array(v45);

                this.slice(a16, f);

            } catch(e49) {

            }

            return a36;

        },

    };

    return v50;

}

f14(2907, 2451, 1433);

f14(2451, 2451, 1433);

const v53 = f14(2907, 1433, 2907);

const v54 = [-2.66469588301522,-5.085785195812283e+307,-4.0,3.0,-5.0,-1e-15];

function f55() {

    for (let v56 = 0; v56 < 5; v56++) {

        const v57 = {};

        ("c").matchAll(/UceYo*/mudsg);

        for (const v61 of v54) {

            const v66 = {

                set a(a63) {

                    eval(v61);

                },

            };

            using v67 = v66;

        }

    }

    v53[2] >>= 2907;

    const v68 = v13.length;

    v10[v68] += v68;

    const v70 = Symbol.dispose;

    const v72 = {

        value: v68,

        [v70]() {

            return this;

        },

    };

    using v73 = v72;

    try { Reflect.set(); } catch (e) {}

    const v78 = new Uint32Array([-39424,4294967297,-9007199254740991,-11,-21481]);

    v78[4];

    return v54;

}

f55();

f55();

%OptimizeMaglevOnNextCall(f55);

f55();