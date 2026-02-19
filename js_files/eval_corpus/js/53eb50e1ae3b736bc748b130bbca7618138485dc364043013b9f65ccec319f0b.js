
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor().AsyncDisposableStack;

const v3 = new v2();

try { v3.use(v2); } catch (e) {}

const v5 = [-11311];

const v8 = new Set();

function f9() {

    try {

        v8.delete();

    } catch(e11) {

    }

    let [v12] = v8;

    const v13 = v12 ?? v12;

    const v39 = {

        p(a15, a16) {

            a16 >> a16;

            const v18 = a15.constructor;

            let v19;

            try { v19 = v18(); } catch (e) {}

            function f20() {

                let v21 = -163530867;

                v21++;

                function f23(a24) {

                    const v25 = { a: v21 };

                    return f9;

                }

                f23(v19);

                return f23;

            }

            f20();

            const v28 = a16[0];

            v28 ?? v28;

            let v30 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);

            function f31() {

                return a16;

            }

            f31();

            v12 << v13;

            const v35 = v5["keys"]();

            try { v35.reduce(); } catch (e) {}

            let v37;

            try { v37 = v30.valueOf(); } catch (e) {}

            v37--;

            return v30;

        },

    };

    try { v39(); } catch (e) {}

    let v41;

    try { v41 = v39.p(f9, 1073741824); } catch (e) {}

    try { v41.valueOf(); } catch (e) {}

    const v44 = v39["p"]("p", "p");

    try { v44.valueOf(); } catch (e) {}

    try { v44.valueOf(constructor); } catch (e) {}

    const v52 = {

        get f() {

            return this;

        },

        set a(a49) {

            eval();

        },

    };

    return f9;

}

const v53 = f9();

f9();

const v55 = /\u{12345}\u{23456}/dvi;

function f56(a57, a58) {

    %OptimizeFunctionOnNextCall(v53);

    v53();

}

v55.toString = f56;

class C60 extends Set {

    [v55] = v55;

}