
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Set();

function f3() {

    v2.delete(f3);

    let [v5] = v2;

    const v12 = {

        p(a7, a8) {

            a8[0];

            let v10 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);

            v10.valueOf();

            return v10;

        },

    };

    let v13;

    try { v13 = v12.p(f3, 1073741824); } catch (e) {}

    v13.type();

    const v16 = v12["p"]("p", "p");

    v16.valueOf();

    const v18 = v16.valueOf();

    v18 - v18;

    v16.dotAll;

    const v22 = {

        get f() {

            return this;

        },

    };

    return f3;

}

const v23 = f3();

f3();

const v25 = /\u{12345}\u{23456}/dvi;

function f26(a27, a28) {

    %OptimizeFunctionOnNextCall(v23);

    v23();

}

v25.toString = f26;

class C30 extends Set {

    [v25] = v25;

}