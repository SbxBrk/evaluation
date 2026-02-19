
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

    this.f = this;

    this.d = -65536;

    this.e = -65536;

    this.f = -65536;

}

new F0();

new F0();

new F0();

[-4294967296,-1073741824,-54867,59117,-63834,9,-4294967295];

[6,5,-41088,-958380485];

[-302848091,-1923905466,-58893,9007199254740992,1073741824,-39533,-9407,-18415,-63109,1856739116];

[81470264,2147483649,536870888,16,-1073741824,13,13,3,268435440];

[1073741825,-1073741824,-2,257,1011446379,1,65535,536870912];

[3,65537];

class C15 {

    constructor(a17, a18, a19) {

        function f20() {

        }

        const v24 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x09,

            0x02, 0x60, 0x00, 0x01, 0x6F, 0x60, 0x01, 0x7C, 0x00, 0x02,

            0x18, 0x01, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73,

            0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F,

            0x76, 0x32, 0x30, 0x00, 0x00, 0x03, 0x02, 0x01, 0x01, 0x04,

            0x01, 0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06,

            0x01, 0x02, 0x77, 0x30, 0x00, 0x01, 0x09, 0x01, 0x00, 0x0A,

            0x0A, 0x01, 0x08, 0x01, 0x01, 0x6F, 0x10, 0x00, 0x21, 0x01,

            0x0B,

        ])),

        { imports: {

            import_0_v20: f20,

        } });

        const v25 = v24.exports;

        v25.w0();

        v25.w0();

    }

}

new C15();

const v29 = %WasmStruct();

gc();