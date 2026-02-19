
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];

function F3(a5) {

    if (!new.target) { throw 'must be called with new'; }

    this.d = a5;

    this.f = a5;

}

new F3();

const v7 = new F3();

new F3();

({}).constructor.seal();

function f15() {

    f15 == f15;

    return f15;

}

function F18() {

    if (!new.target) { throw 'must be called with new'; }

    this.a = -8764;

}

let v22 = 9223372036854775807;

v22--;

const v24 = new F18();

gc();

F18 ?? F18;

class C28 extends F18 {

    static #p(a30) {

        Math.imul(2147483649n, v7);

        Object.defineProperty(F18, "string", { writable: true, value: F18 });

        source(2147483649n, source, source, "f", "2W");

        const v41 = [1804851780,4006,-65537,-1073741824,0,6491,-4294967297,-2,51468,128];

        for (const v42 in v41) {

            super.a;

            const v46 = { maxByteLength: 255 };

            Uint8Array(v24, 255, 255);

        }

        function f50() {

            let v52 = undefined;

            v52 = this;

            return this;

        }

        f50.call();

        ~2955;

        Math.expm1(v22);

        v41 ^ v41;

        Uint8ClampedArray(v41, 127, -9223372036854775808);

        Math.pow();

    }

}

let v66 = WebAssembly.JSTag;

let v67 = new WebAssembly.Tag({parameters: ["f32"]});

const v74 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0B,

    0x02, 0x60, 0x01, 0x7F, 0x01, 0x6F, 0x60, 0x02, 0x7C, 0x7F,

    0x00, 0x02, 0x18, 0x01, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72,

    0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F,

    0x30, 0x5F, 0x76, 0x32, 0x35, 0x00, 0x00, 0x03, 0x02, 0x01,

    0x01, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00,

    0x07, 0x06, 0x01, 0x02, 0x77, 0x30, 0x00, 0x01, 0x09, 0x01,

    0x00, 0x0A, 0x19, 0x01, 0x17, 0x03, 0x01, 0x7F, 0x01, 0x6F,

    0x01, 0x7C, 0x41, 0x08, 0x21, 0x02, 0x20, 0x02, 0x10, 0x00,

    0x21, 0x03, 0x20, 0x00, 0x9A, 0x21, 0x04, 0x0B,

])),

{ imports: {

    import_0_v25: gc,

} });

v74.exports.w0();