
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v7 = {

    p() {

        new Uint32Array(this, this);

        new BigUint64Array();

        new BigInt64Array();

        return Uint32Array;

    },

};

const v8 = [0.10004126227146926,1e-15,Infinity,1.7976931348623157e+308,4.0,3.0,1000000000.0,-3.2066099223494217e+307,0.8664037664608085,-2.2250738585072014e-308];

function f10(a11, a12, a13) {

    function f14(a15) {

        const v17 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

            0x01, 0x60, 0x00, 0x00, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01,

            0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

            0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x04,

            0x01, 0x02, 0x00, 0x0B,

        ])));

        v17.exports.w0(f14);

        function f20() {

            try {

                v7.p(v8, a11);

            } catch(e22) {

            }

            const v23 = [4,-61572,9,1957989437,1073741824,128,-2];

            for (let v24 = 0; v24 < 5; v24++) {

                v23[1587200051];

                class C27 extends WeakMap {

                }

            }

            return a11;

        }

        f20();

        f20();

        return f20;

    }

    %OptimizeFunctionOnNextCall(f14);

    return f14(f10);

}

const v31 = f10(1587200051, v7, 1587200051);

f10(v31, v31, v7);