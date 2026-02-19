
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = -1181067368;

const v2 = [v1,v1];

class C4 {

    valueOf(a6, a7, a8) {

        const v9 = super.e;

        v1 = v2;

        try {

            const t7 = {};

            t7.g = 65537;

            const t9 = {};

            t9.a = 0;

            super.h;

            try {

                super.n();

            } catch(e14) {

            }

            const t16 = {};

            t16.f = 65537;

        } catch(e16) {

            try { v9(); } catch (e) {}

            try {

                super.sort();

            } catch(e19) {

            }

        }

    }

}

class C22 {

    m(a24) {

        function f25(a26, a27) {

            class C28 {

            }

            function f29(a30) {

                return 0;

            }

            C22.onmessage = f29;

            const v32 = Symbol();

            const v34 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                0x01, 0x00,

            ])));

            const v35 = v34.constructor;

            try { v35(v32); } catch (e) {}

            for (const v37 in "toTimeString") {

                ("-5").anchor();

                function F40(a42, a43, a44) {

                    if (!new.target) { throw 'must be called with new'; }

                    class C45 {

                        static set f(a47) {

                        }

                    }

                }

            }

            return v2;

        }

        new Worker(f25, { type: "function" });

    }

}

const v52 = new C22();

v52.m(0, C22, v2);