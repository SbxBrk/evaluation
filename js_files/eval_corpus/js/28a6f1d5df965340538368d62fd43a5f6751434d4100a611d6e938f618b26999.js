
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-737618.2879165434,1000.0,0.5068772833717476,5.0,-1000000.0];

const v1 = [-7.539029914033614,-2.2250738585072014e-308];

const v2 = [0.10908090044721563,1.0,-174.97066152776574];

const v3 = [-10326,-2,127];

const v4 = [5,-37046528,-16,9223372036854775807];

v4[2] = v4;

const v5 = [-12,7,10000,10,-4096,9,7,-41821,4,9007199254740991];

function F6(a8, a9, a10, a11) {

    if (!new.target) { throw 'must be called with new'; }

    try { a9.findIndex(v1); } catch (e) {}

    this.f = a8;

    try {

        const v14 = Symbol.dispose;

        const v16 = {

            value: v1,

            [v14]() {

            },

        };

        using v17 = v16;

    } catch(e18) {

    }

    this.e = a10;

}

const v20 = new F6(v2, v2, v3, v2);

new F6(v2, v5, v20, v5);

new F6(v0, v0, v4, v4);

[-5.0,2.5792569161037306,-9.996292113736423];

for (const v25 of "execution") {

    class C29 {

    }

    class C30 extends C29 {

    }

    function f31(a32, a33) {

        const v34 = {};

        const v35 = v34.e;

        v35.length = v35;

        const t36 = v34.e;

        const v37 = new t36();

        v37.constructor;

    }

    try { ("async").anchor(v4); } catch (e) {}

    const v43 = gc({})?.catch;

    try { new v43(); } catch (e) {}

    let v45 = -1.7976931348623157e+308;

    v45--;

    v45 + v45;

    const v52 = {

        p(a49, a50) {

            let v51 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);

            return v51;

        },

    };

    ({ a: v43, __proto__: v3, h: v3 }).toString(gc);

}