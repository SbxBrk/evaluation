
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f1(a2, a3, a4) {

    for (let v5 = 0; v5 < 5; v5++) {

        const v6 = /Z()D{z}?/mdi;

        const v7 = {};

        function f8(a9, a10) {

            return v7;

        }

        using v11 = v7;

        yield v6;

        ({"b":a3,"d":Int16Array,"h":a4,} = v7);

    }

    function F13() {

        if (!new.target) { throw 'must be called with new'; }

    }

    const v15 = F13();

    for (let [i19, i20] = (() => {

            4294967296 <= 4294967296;

            return [0, 4294967296];

        })();

        i19;

        ) {

    }

    function f25(a26, a27, a28, a29) {

        return v15;

    }

    return f25(v15, a4, Int16Array, f1);

}

const v31 = f1(Int16Array, Int16Array, f1);

try { v31.toArray(); } catch (e) {}

%OptimizeMaglevOnNextCall(f1);

f1();