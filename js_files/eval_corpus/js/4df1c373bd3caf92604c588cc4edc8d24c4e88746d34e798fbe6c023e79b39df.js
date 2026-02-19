
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f1(a2, a3, a4) {

    for (let v5 = 0; v5 < 5; v5++) {

        const v6 = /Z()D{z}?/mdi;

        const v10 = {

            o(a8, a9) {

                return Int16Array;

            },

        };

        function f11(a12, a13) {

            return v10;

        }

        using v14 = v10;

        yield v6;

        ({"b":a3,"d":Int16Array,"h":a4,} = v10);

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

    return F16;

}

const v28 = f1(Int16Array, Int16Array, Int16Array);

try { v28.toArray(); } catch (e) {}

%OptimizeMaglevOnNextCall(f1);

f1();