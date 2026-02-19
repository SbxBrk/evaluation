
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        const v7 = { [1467691842n]: -65536n };

        class C8 {

            m(a10) {

            }

        }

        for (let i13 = 0, i14 = 10;

            (() => {

                const v15 = i13 && i13;

                -v15;

                v15 || v15;

                return i13;

            })();

            ) {

        }

        const v22 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));

        C8();

        function f24() {

            return f24;

        }

        function f27() {

            const v28 = new Uint32Array();

            const v29 = v28[127];

            v28.return = v29;

            new Float64Array();

            function F32(a34, a35, a36) {

                if (!new.target) { throw 'must be called with new'; }

            }

            try { F32(Uint32Array, "n", v29); } catch (e) {}

            return a2;

        }

        f27();

        f27();

        %OptimizeMaglevOnNextCall(f27);

        const v41 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x05,

            0x01, 0x60, 0x00, 0x01, 0x70, 0x02, 0x18, 0x01, 0x07, 0x69,

            0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70,

            0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76, 0x32, 0x34, 0x00,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A,

            0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03,

            0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x0D, 0x01, 0x02, 0x00,

            0x41, 0x00, 0x0B, 0x00, 0x05, 0x00, 0x00, 0x00, 0x00, 0x00,

            0x0A, 0x01, 0x00,

        ])),

        { imports: {

            import_0_v24: f24,

        } });

        for ((() => {

                function F43(a45, a46, a47) {

                    if (!new.target) { throw 'must be called with new'; }

                }

            })();

            10;

            ) {

            try {

            const t0 = 10;

            t0();

            } catch (e) {}

        }

        class C49 {

        }

        return 10;

    }

    for (let v50 = 0; v50 < 5; v50++) {

        ("p").search(f4);

    }

    return f0;

}

const v55 = { type: "function" };

const v56 = new Worker(f0, v55);

v56.getMessage(v55);