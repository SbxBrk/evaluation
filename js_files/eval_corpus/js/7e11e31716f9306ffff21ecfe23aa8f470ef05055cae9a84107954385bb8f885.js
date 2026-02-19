
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    function* f4(a5, a6, a7) {

        for (let v8 = 0; v8 < 5; v8++) {

            const v9 = /Z()D{z}?/mdi;

            const v10 = {};

            function f11(a12, a13) {

                return v10;

            }

            using v14 = v10;

            yield v9;

            ({"b":a6,"d":Int16Array,"h":a7,} = v10);

        }

        function F16() {

            if (!new.target) { throw 'must be called with new'; }

        }

        const v18 = F16();

        for (let [i22, i23] = (() => {

                4294967296 <= 4294967296;

                return [0, 4294967296];

            })();

            i22;

            ) {

        }

        function f28(a29, a30, a31, a32) {

            return v18;

        }

        f28(v18, a7, Int16Array, f4);

        return a6;

    }

    const v34 = f4();

    try { v34.toArray(a2, f0, Int16Array); } catch (e) {}

    %OptimizeMaglevOnNextCall(f4);

    return f4();

}

f0(f0, f0);