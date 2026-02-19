
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];

function f4(a5, a6) {

    const v13 = {

        ..."f",

        ["536870888"](a8, a9) {

            function f10() {

                return "536870888";

            }

            try { a5("536870888", a9); } catch (e) {}

        },

    };

}

const v14 = [-2,2147483649,4,4294967296,-1024,4294967295,1073741824,-44267,-158892345,-12];

class C15 {

    static set a(a17) {

        try {

        } catch(e18) {

        }

    }

    static o(a20) {

    }

}

function F21(a23, a24, a25) {

    if (!new.target) { throw 'must be called with new'; }

}

const v26 = {};

for (let v27 = 0; v27 < 32; v27++) {

}

function F28() {

    if (!new.target) { throw 'must be called with new'; }

}

gc();

function F32(a34, a35, a36) {

    if (!new.target) { throw 'must be called with new'; }

}

const v37 = v14[1];

class C38 extends F28 {

    static #p(a40) {

    }

}

function* f41(a42, a43, a44) {

}

function f45() {

}

const v46 = {};

function f47() {

    for (let v48 = 0; v48 < 5; v48++) {

    }

}

const v50 = -32012 / -32012;

const v56 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x06,

    0x01, 0x60, 0x02, 0x7C, 0x7F, 0x00, 0x03, 0x02, 0x01, 0x00,

    0x04, 0x01, 0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07,

    0x06, 0x01, 0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00,

    0x0A, 0x17, 0x01, 0x15, 0x02, 0x01, 0x7F, 0x01, 0x7F, 0x41,

    0x80, 0x80, 0x80, 0x80, 0x04, 0x21, 0x02, 0x20, 0x02, 0x20,

    0x01, 0x70, 0x21, 0x03, 0x0B,

])));

v56.exports.w0(v50, v37);