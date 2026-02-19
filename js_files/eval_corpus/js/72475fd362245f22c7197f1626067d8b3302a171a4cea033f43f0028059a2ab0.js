
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
gc();

gc();

const v6 = new Float64Array();

const v9 = ("function").padEnd("536870887");

try { v9.sup(); } catch (e) {}

function f11(a12) {

    const v17 = {

        m(a14, a15, a16) {

        },

    };

    const v18 = v6.byteLength;

    v18 != v18;

    function f21() {

        return { __proto__: "P", f: 1e-15 };

    }

    for (let v25 = 0; v25 < 25; v25++) {

        try { ("p").search(f21); } catch (e) {}

        "p" + v25;

    }

    const v31 = ("function").normalize("NFD");

    try { new v31(); } catch (e) {}

    function f33() {

    }

    try { f33.apply(f33, Uint16Array); } catch (e) {}

    const v36 = v17[Symbol.match];

    new Int32Array(v36, v36, v18);

}

f11();

f11();

%OptimizeFunctionOnNextCall(f11);

f11();