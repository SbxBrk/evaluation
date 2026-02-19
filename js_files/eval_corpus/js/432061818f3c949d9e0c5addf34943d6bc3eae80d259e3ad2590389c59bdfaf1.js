
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5) {

    if (!new.target) { throw 'must be called with new'; }

    this.f = 0.8921992212269769;

}

new F3();

new F3(6.162500171526476e+307);

new F3(6.162500171526476e+307);

class C9 {

    set h(a11) {

        try { new a11(6.162500171526476e+307); } catch (e) {}

        new Array(255);

    }

}

new C9();

("boolean").length;

new Float64Array(64);

function f28(a29, a30) {

    class C33 {

    }

    try { C33.apply(2, Uint8ClampedArray); } catch (e) {}

    const v37 = {

        p(a36) {

            return a29;

        },

    };

    return Uint8ClampedArray;

}

f28(f28, f28);

%OptimizeMaglevOnNextCall(f28);

f28();

new Float32Array(3664);

const v42 = /(\2)(\1)/mdvsg;

function f43(a44) {

    v42.test(a44);

    (16).buffer;

    class C47 {

    }

    const t37 = this.DisposableStack;

    new t37();

    return f43;

}

f43(f43);

new Uint16Array(3664);

let v53 = 512;

class C59 {

    static {

        this.e;

        super[("boolean").length];

        const v70 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x0D, 0x01, 0x7C, 0x00, 0x44, 0x00, 0x00, 0x00, 0x00,

            0x00, 0x00, 0x14, 0xC0, 0x0B, 0x07, 0x07, 0x01, 0x03, 0x77,

            0x67, 0x30, 0x03, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

        ])));

        const v71 = {};

        const v76 = {

            o(a74, a75) {

                let [] = a74;

                return a75;

            },

        };

        try {

            v76.o();

        } catch(e78) {

        }

        gc({ execution: "async", type: "major" });

    }

}

new C59();

function f82() {

    let v84 = undefined;

    v84 = 20672n;

    try {

        new f82();

    } catch(e86) {

    }

    v84 = 65535n;

    const v87 = {};

}

f82();

const v89 = [4,-61572,9,1957989437,1073741824,128,-2];

v89.at();

for (let v91 = 0; v91 < 5; v91++) {

    [v89[v91]];

}

new Int16Array(v53);

const v96 = new Int8Array();

function f98(a99, a100, a101) {

    a101 >>> a101;

    Math[4294967295] = v96.copyWithin();

    --v53;

}

f98();

f98(Uint16Array, Int8Array, 64);

%OptimizeFunctionOnNextCall(f98);

f98(Uint16Array, Int8Array, 64);

f98();

%OptimizeMaglevOnNextCall(f98);

gc();

function f111(a112, a113, a114) {

    const v116 = {};

    const v117 = {};

}

f98();