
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

    return F13();

}

const v16 = f1(f1, Int16Array, Int16Array);

try { v16.toArray(); } catch (e) {}

%OptimizeMaglevOnNextCall(f1);

f1();