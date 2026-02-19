
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static [-1000000.0];

    static #valueOf(a5) {

    }

}

const v6 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));

new C3();

/FD+/usiy;

function F11(a13, a14, a15) {

    if (!new.target) { throw 'must be called with new'; }

}

const v16 = new F11();

function f17() {

    const v19 = Symbol.dispose;

    if (v19) {

        class C22 {

            o(a24) {

                try { this.o(this, C22, this, C22); } catch (e) {}

                let v26 = 9007199254740991;

                for (let i = 0; i < 5; i++) {

                    v26 < 30271;

                    const v29 = v26++;

                    v29 >>> v29;

                }

            }

        }

        ("38852").normalize("NFKC");

    } else {

        new Set();

    }

    const v35 = {

        [v19]() {

        },

    };

    let v37 = 1073741825;

    Math.cosh(v37);

    -1000000.0 & v37;

    const v42 = -2.062497970973811 || v37;

    v37--;

    v42 & 3;

    3 >>> -1000000.0;

    using v46 = v35;

    for (const v47 in F11) {

        v16[v47];

    }

    return v35;

}

f17();

f17();

%OptimizeMaglevOnNextCall(f17);

f17();