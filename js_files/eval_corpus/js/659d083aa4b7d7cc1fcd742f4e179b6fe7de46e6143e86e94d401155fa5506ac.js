
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [NaN,-4.0];

function* f2(a3, a4, a5) {

    const v6 = a5.toString(a3);

    for (let v7 = 0; v7 < 5; v7++) {

        const v8 = /Z()D{z}?/mdi;

        const v9 = {};

        function f10(a11, a12) {

            return v9;

        }

        f10(v0, v6);

        using v14 = v9;

        yield v8;

        ({"b":a4,"d":Int16Array,"h":a5,} = v9);

    }

    function F16() {

        if (!new.target) { throw 'must be called with new'; }

    }

    F16();

    for (let [i22, i23] = (() => {

            4294967296 <= 4294967296;

            return [0, 4294967296];

        })();

        i22;

        ) {

    }

    const v29 = Set();

    function F30(a32, a33) {

        if (!new.target) { throw 'must be called with new'; }

    }

    F30();

    function f35(a36, a37, a38, a39) {

        return { ...v29 };

    }

    return f35();

}

const v42 = f2(v0, f2, v0);

let v43;

try { v43 = v42.toArray(v0, f2, Int16Array, v42, f2); } catch (e) {}

%OptimizeMaglevOnNextCall(f2);

f2(Int16Array, v43, v42);