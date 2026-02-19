
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    const v16 = {

        p(a3, a4) {

            const v5 = this.p;

            try { v5(f1, this, f1, f1, v5); } catch (e) {}

            const v7 = this.__lookupGetter__;

            try { v7(); } catch (e) {}

            try { v7(); } catch (e) {}

            a4?.__lookupGetter__;

            let v11 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);

            const v12 = v11.type();

            v12.mutable = v12;

            const v13 = v11.valueOf();

            v13 >>> v13;

            v13 - v13;

            return v11;

        },

    };

    v16.p();

    const v18 = v16.p(v16, v16);

    function f19() {

        f19.f = f19;

    }

    f19();

    f19();

    try { v18(); } catch (e) {}

    const v23 = v18.constructor;

    try { v23(); } catch (e) {}

    const v26 = v16["p"]();

    const v27 = v26.valueOf();

    v27 * v27;

    const v29 = v26.constructor;

    v29.bind(28665, v27, v26, v29);

    v29.arguments;

    28665 == "p";

    return f1;

}

f1();

const v34 = f1();

const v36 = /\u{12345}\u{23456}/dvi;

function f37(a38, a39) {

    %OptimizeFunctionOnNextCall(v34);

    v34();

}

v36.toString = f37;

class C41 extends Set {

    [v36] = v36;

}