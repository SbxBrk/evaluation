
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static #f = -1.7719135954397203e+308;

    static get a() {

        this[this] = -1;

        try { this(-1.7719135954397203e+308, 0.0); } catch (e) {}

        const v8 = new Int32Array([-2.2250738585072014e-308,-515102.9807656269,Infinity,1000000000000.0,809151.0890603226,-0.0,-3.0]);

        v8["sort"]();

        new Float32Array(3);

        function f14(a15, a16, a17) {

            gc();

            arguments[1073741825] = arguments;

            return a16;

        }

        new BigUint64Array(2);

        class C25 {

            constructor(a27, a28, a29, a30) {

                arguments[1073741824] = arguments;

            }

        }

        const v33 = new BigInt64Array(127);

        return v33;

    }

}

new C3();

function F35() {

    if (!new.target) { throw 'must be called with new'; }

    this.e = -11852;

    let v38 = 0;

    while (v38 < 2) {

        this[-11852];

        v38++;

    }

}

new F35();

new C3();

const v45 = new C3();

const v46 = [-1.7719135954397203e+308];

[v46,C3,[v46,0.0,C3,v46,v45]];

new Uint32Array(3687);

new Uint32Array(8);

new Int8Array(3110);

new BigUint64Array(814);

new Int8Array(6);

try {

    new Int8Array(814, 6);

} catch(e65) {

}

new Int32Array();

[-30745,2,16,-9007199254740991];

[536870887,-53817,-2147483649,49718,652095579,127,4294967297,8,268435441,-1082590804];

[-32115,268435441,-15,-1073741824,0,-10];

new Float32Array(3);

const v79 = /NBsa|bc(8pU?)/ugy;

const v80 = /foo[z]*/usgi;

const v81 = /(V)/mugy;

v81 % Float32Array;

new Uint8ClampedArray();

function f85(a86, a87, a88) {

    [268435440,-5488,-2147483649,536870889,-1246036791,-11,-350,20024,1000];

    !true;

    function F92(a94, a95) {

        if (!new.target) { throw 'must be called with new'; }

    }

    try { F92(); } catch (e) {}

    let v97 = 4096;

    v97--;

}

class C99 {

    constructor(a101, a102, a103) {

        function f104() {

        }

        const v111 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x09,

            0x02, 0x60, 0x00, 0x01, 0x6F, 0x60, 0x01, 0x7C, 0x00, 0x02,

            0x19, 0x01, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73,

            0x0D, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F,

            0x76, 0x31, 0x30, 0x34, 0x00, 0x00, 0x03, 0x02, 0x01, 0x01,

            0x04, 0x01, 0x00, 0x05, 0x06, 0x01, 0x05, 0x01, 0xD0, 0xC0,

            0x0F, 0x06, 0x0F, 0x01, 0x7E, 0x00, 0x42, 0x80, 0x80, 0x80,

            0x80, 0x80, 0x80, 0x80, 0x80, 0x80, 0x7F, 0x0B, 0x07, 0x0C,

            0x02, 0x02, 0x77, 0x30, 0x00, 0x01, 0x03, 0x77, 0x67, 0x30,

            0x03, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x0A, 0x01, 0x08, 0x01,

            0x01, 0x6F, 0x10, 0x00, 0x21, 0x01, 0x0B,

        ])),

        { imports: {

            import_0_v104: f104,

        } });

        v111.exports.w0();

        const v117 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x06,

            0x01, 0x60, 0x02, 0x7E, 0x7D, 0x00, 0x03, 0x01, 0x00, 0x04,

            0x01, 0x00, 0x05, 0x03, 0x01, 0x00, 0x08, 0x0D, 0x03, 0x01,

            0x00, 0x00, 0x06, 0x0D, 0x01, 0x7C, 0x00, 0x44, 0x00, 0x00,

            0x00, 0x00, 0x00, 0x00, 0x14, 0xC0, 0x0B, 0x07, 0x07, 0x01,

            0x03, 0x77, 0x67, 0x30, 0x03, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));

    }

}

new C99(v79, v80);

new C99(v81, v79, 13);

const v123 = new Int8Array(1000);

const v124 = {};

delete v123?.length;

gc();