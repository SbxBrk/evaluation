
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6) {

    return a6;

}

function f7() {

    const v11 = {

        o(a9, a10) {

            return a10;

        },

    };

}

f7.e = 4096;

function f13() {

    try { new Symbol(); } catch (e) {}

    const v16 = Symbol.dispose;

    const v17 = v16.description;

    Symbol.for(Symbol.for(v17).description);

    const v22 = {

        [v16]() {

        },

    };

    v22.b = v16;

    v22.b = v22;

    using v23 = v22;

    let v24 = -4294967295;

    v24++;

    function f26(a27, a28, a29, a30) {

        a28.e = v17;

        a28.call(-2.542852324939062);

        a27 / a27;

        return a28;

    }

    const v33 = f26(-2.0, f7);

    v33.e = v33;

    const v34 = new v33();

    v34.constructor();

    const v36 = { a: v24 };

    v36.b = v33;

    v36.a;

    const v38 = [536870912,4];

    v38.valueOf = f3;

    try { new Math(Int32Array); } catch (e) {}

    const v42 = v38 >> 45324;

    v42 & v42;

    const v44 = v36.a;

    -(v44 | v44);

    return v22;

}

f13();

f13();

%OptimizeMaglevOnNextCall(f13);

f13();