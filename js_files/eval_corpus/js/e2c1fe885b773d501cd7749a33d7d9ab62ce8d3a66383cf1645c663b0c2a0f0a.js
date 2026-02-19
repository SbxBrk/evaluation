
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4() {

    const v19 = {

        p(a6, a7) {

            const v8 = a7?.p;

            try { new v8("d"); } catch (e) {}

            const v10 = this?.__lookupGetter__;

            try { v10(v10); } catch (e) {}

            try { new v10("d"); } catch (e) {}

            a7?.__lookupGetter__;

            this.d = this;

            let v14 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);

            let v15;

            try { v15 = v14.type(); } catch (e) {}

            v15.mutable = v15;

            let v16;

            try { v16 = v14.valueOf(); } catch (e) {}

            v16 >>> v16;

            v16 - v16;

            return v14;

        },

    };

    try { v19.p(1, 512); } catch (e) {}

    let v21;

    try { v21 = v19.p(v19, v19); } catch (e) {}

    try { v21.valueOf(); } catch (e) {}

    const v23 = v21?.constructor;

    try { new v23(Array); } catch (e) {}

    try { v23(); } catch (e) {}

    const v26 = v21.constructor;

    try { v26(); } catch (e) {}

    try { v26(); } catch (e) {}

    try { ("p").fixed(); } catch (e) {}

    const t32 = "p";

    t32[0] = "p";

    const v31 = v19["p"]();

    const v32 = v31.type();

    v32.e = v32;

    let v33;

    try { v33 = v31.valueOf(v26, v19, Array, Array, f4); } catch (e) {}

    const v34 = v33 * v33;

    const v35 = v31.constructor;

    v35.bind(v34);

    v35.arguments;

    let v38;

    try { v38 = ("p").trimEnd(); } catch (e) {}

    v38 == v38;

    const v41 = {

        get f() {

        },

    };

    v41.g = v41;

    return f4;

}

f4();

const v43 = f4();

const v45 = /\u{12345}\u{23456}/dvi;

function f46(a47, a48) {

    %OptimizeFunctionOnNextCall(v43);

    v43();

}

v45.toString = f46;

class C50 extends Set {

    [v45] = v45;

}