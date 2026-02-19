
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

}

function f2(a3, a4, a5) {

    function f6() {

        ("63515").constructor;

        const v10 = Float32Array();

        class C11 {

            m(a13) {

            }

            constructor(a15, a16) {

            }

        }

        function F17(a19) {

            if (!new.target) { throw 'must be called with new'; }

        }

        function F21(a23, a24, a25, a26) {

            if (!new.target) { throw 'must be called with new'; }

            try { this(F21, a26, 1.0930548951035331e+307); } catch (e) {}

        }

        F0("63515", f2, "63515");

        function f29(a30, a31, a32) {

            a31 ?? a31;

            a32 >>> a32;

            ({})[1];

            return v10;

        }

        f29();

        f29();

        %OptimizeMaglevOnNextCall(f29);

        f29();

        const v40 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));

        const v41 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));

        C11(C11, a4);

        return 1.0930548951035331e+307;

    }

    for (let v43 = 0; v43 < 5; v43++) {

        ("p").search(f6);

    }

    return a3;

}

const v49 = new Worker(f2, { type: "function" });

v49.getMessage();