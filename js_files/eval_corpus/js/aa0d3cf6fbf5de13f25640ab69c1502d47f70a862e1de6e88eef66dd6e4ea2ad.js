
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    toString(a5) {

        const v6 = %WasmArray();

    }

    b = 11;

    p(a8, a9) {

        let v10 = 10;

        for (; v10--;) {

            const v15 = Array(761323137);

            v15.push(Uint8Array);

            v15.concat(Uint8Array);

            new BigInt64Array(5);

            new Uint8Array(1000);

            new Float64Array(51);

            const t14 = "I";

            delete t14[9];

            ("255").normalize("NFKD");

        }

    }

}

const v30 = new C3();

const v31 = new C3();

function f35() {

    const v46 = {

        p(a37, a38) {

            try {

                v31.p(this, this, v31, "133");

            } catch(e40) {

            }

            a38--;

            this.d = this;

            let v42 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);

            v42.type();

            let v44;

            try { v44 = v42.valueOf(); } catch (e) {}

            v44 - v44;

            return v42;

        },

    };

    try { v46.p(v46, v46); } catch (e) {}

    const t40 = "p";

    t40[0] = "p";

    const v49 = v46["p"]();

    let v50;

    try { v50 = v49.valueOf(); } catch (e) {}

    const v51 = v50--;

    const v52 = v49.constructor;

    try { v52(); } catch (e) {}

    try { v52(); } catch (e) {}

    const v59 = {

        get f() {

            const v58 = {

                value: v51,

                [Symbol]() {

                    return v50;

                },

            };

        },

        268435440: v46,

        ..."X5Y",

        f: "undefined",

    };

    return f35;

}

const v60 = f35();

f35();

const v63 = /\u{12345}\u{23456}/dvi;

v30.b += 6.9362981160541;

function f64(a65, a66) {

    %OptimizeFunctionOnNextCall(v60);

    v60();

}

v63.toString = f64;

class C68 extends Set {

    [v63] = v63;

}