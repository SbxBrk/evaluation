
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

    this.c = 65535;

    this.e = 65535;

    this.f = 65535;

}

const v3 = new F0();

const v4 = new F0();

const v5 = new F0();

function f9(a10, a11, a12, a13) {

    a11.c = a11;

    return a11;

    function f14(a15, a16, a17) {

        function f18() {

            const v19 = [4,-61572,9,1957989437,1073741824,128,-2];

            v19[5] = v19;

            for (let v20 = 0; v20 < 5; v20++) {

                v20++;

                const v22 = v19[v20];

                let v23 = v22 * v22;

                const v24 = v23++;

                v24 & v24;

            }

            return a17;

        }

        f18(1, F0, a11);

        return f14;

    }

    f14(f14, f14, f14);

    const v53 = {

        [1](a29) {

            const v30 = %WasmStruct();

            v30[84] = v30;

            [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];

            function f32(a33, a34, a35) {

                a33.g = a35;

                a33.g = a33;

                return a35;

            }

            f32(f32);

            f32();

        },

        m(a39, a40) {

            return a39 ^= a40;

        },

        set b(a42) {

            this.g;

            new Uint32Array(6);

            new BigUint64Array(129);

            new Int16Array(1324);

        },

    };

    return v53;

}

f9(v3, v3, f9, v3).c;

const v56 = f9(v3, v3, f9, v5);

v56.c = v56;

f9(v3, v4, v4, v4);

function F58(a60, a61) {

    if (!new.target) { throw 'must be called with new'; }

    const v62 = this?.__lookupGetter__;

    try { new v62(1); } catch (e) {}

    a60.e = a60;

    a61.e = a61;

    this.h = -4294967296;

    this.g = f9;

}

F58.e = F58;

const v64 = new F58(v56, v4);

const v65 = new F58(f9, v3);

new F58(v65, v3);

function f67(a68, a69) {

}

try { new BigInt64Array(v56, v64, v64); } catch (e) {}

function f72() {

    function f74() {

        for (let i76 = 15, i77 = 0;

            (() => {

                const v78 = i77 % i77;

                i76 !== i76;

                return v78;

            })();

            ) {

        }

        return f74;

    }

    f74.arguments = f74;

    class C86 {

    }

    const v87 = [536870912,4];

    for (let [i100, i101] = (() => {

            class C89 {

            }

            C89.name = C89;

            function f90(a91) {

                a91.length;

                const v93 = a91 >>> a91;

                v93 >>> v93;

                const v95 = {};

                v95[0] = v95;

            }

            let v96;

            try { v96 = f90.bind(v87); } catch (e) {}

            v96.name = v96;

            let v97;

            try { v97 = f90(v87); } catch (e) {}

            v97 ?? v97;

            %OptimizeFunctionOnNextCall(f90);

            return [0, 10];

        })();

        (() => {

            i101 !== i101;

            function f103() {

            }

            try { f103(); } catch (e) {}

            const t4 = f103.constructor;

            const v108 = t4(C86);

            v108.e = v108;

            return i100;

        })();

        ) {

    }

    const v115 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

        0x01, 0x60, 0x00, 0x00, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01,

        0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

        0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x0D,

        0x01, 0x0B, 0x01, 0x01, 0x7D, 0x43, 0x62, 0x13, 0x58, 0xC3,

        0x21, 0x00, 0x0B,

    ])));

    const v116 = v115.exports;

    const v117 = v116?.w0;

    try { new v117(); } catch (e) {}

    const v119 = v116.w0();

    v119 ?? v119;

    class C121 {

    }

    function f122() {

        try { ("p").indexOf(v116); } catch (e) {}

        ("p").charCodeAt(C121);

        return f122;

    }

    const v126 = f122?.constructor;

    try { new v126(-4294967296); } catch (e) {}

    const v128 = f122();

    try { v128.bind(f122); } catch (e) {}

}

f72();

try { gc(); } catch (e) {}

gc();