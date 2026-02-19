
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint32Array(10);

const v7 = new Uint8Array(7);

function f9() {

    const v13 = {

        o(a11, a12) {

            return f9;

        },

    };

    try { v13.propertyIsEnumerable(7); } catch (e) {}

    return v13;

}

function f16() {

    try { new Symbol(); } catch (e) {}

    const v19 = Symbol.dispose;

    const v21 = {

        [v19]() {

        },

    };

    using v22 = v21;

    const v23 = f9.call(-2.0);

    let v24;

    try { v24 = v23.o(v7, v21); } catch (e) {}

    const v26 = new BigInt64Array();

    function f27() {

        const v28 = [4,-61572,9,1957989437,1073741824,128,-2];

        for (let v29 = 0; v29 < 5; v29++) {

            const t26 = v28[v29].forEach;

            t26(v29, f27, v29);

        }

    }

    const v36 = {

        type: "e",

        ...f16,

        get e() {

        },

        set b(a35) {

        },

    };

    const v37 = v21 in v26;

    const t39 = {};

    t39.b = Uint8Array;

    const v39 = {};

    v39.b = Uint8Array;

    v39.h = v24;

    const v40 = {};

    v40.b = Uint8Array;

    v40.h = v24;

    v40.g = v37;

    const v41 = {};

    v41.h = v24;

    v41.g = 5;

    v36.h = v36;

    return v19;

}

f16();

f16();

const v44 = {};

%OptimizeMaglevOnNextCall(f16);

f16();