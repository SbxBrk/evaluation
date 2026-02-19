
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    class C2 {

        #e;

        get c() {

            this != this;

        }

    }

    class C5 extends C2 {

        static #valueOf(a7, a8) {

            super[C2] = C2;

            typeof this === "undefined";

        }

        [C2] = C2;

    }

    const v18 = {

        ["a"](a13, a14, a15, a16) {

            super[C5];

        },

    };

}

new Worker(f0, { type: "function" });

const v36 = {

    valueOf(a24) {

        const v35 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

            0x01, 0x60, 0x09, 0x7F, 0x7C, 0x7D, 0x7C, 0x7C, 0x7F, 0x7C,

            0x7C, 0x7D, 0x01, 0x7D, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01,

            0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

            0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x04,

            0x01, 0x02, 0x00, 0x0B,

        ])));

    },

};

const v38 = Uint32Array.toString();

try { v38.codePointAt(v36); } catch (e) {}