
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [5.0];

const v1 = [2.526320917520483,4.0];

const v2 = [9.056293054891505e+306];

class C3 {

    static p(a5) {

        this.b <<= v0;

        const t6 = {};

        t6.d = v2;

        const v7 = {};

        v7.d = v2;

        v7.h = a5;

        const v8 = {};

        v8.d = v2;

        v8.h = a5;

        v8.a = a5;

        const v9 = {};

        v9.d = v2;

        v9.h = a5;

        v9.g = v1;

        return v7;

    }

}

new C3();

const v11 = new C3();

new C3();

class C16 {

    static #e;

    h = v11;

    static {

        gc();

    }

    static m(a21, a22, a23, a24) {

        for (let i35 = (() => {

                const v30 = new ArrayBuffer(11, { maxByteLength: 3556 });

                const v32 = new BigInt64Array(v30);

                v32.indexOf(-1193172069n);

                return 0;

            })();

            i35 < 5;

            i35++) {

            v11 - i35;

            super[a22];

        }

        return a22;

    }

}

new C16();

new C16();

new C16();

class C46 {

}

Date = C46;

const v50 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x05,

    0x01, 0x60, 0x00, 0x01, 0x6F, 0x02, 0x18, 0x01, 0x07, 0x69,

    0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70,

    0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76, 0x34, 0x37, 0x00,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A,

    0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03,

    0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x0D, 0x01, 0x02, 0x00,

    0x41, 0x00, 0x0B, 0x00, 0x05, 0x00, 0x00, 0x00, 0x00, 0x00,

    0x0A, 0x01, 0x00,

])),

{ imports: {

    import_0_v47: Date,

} });