
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [NaN,-4.0];

function* f2(a3, a4, a5) {

    for (let v6 = 0; v6 < 5; v6++) {

        const t3 = {};

        t3.g = v6;

        const t5 = {};

        t5.d = v0;

        const v9 = /Z()D{z}?/mdi;

        const v10 = { g: v0 };

        function f11(a12, a13) {

            return v10;

        }

        using v14 = v10;

        yield v9;

        ({"b":a4,"d":Int16Array,"h":a5,} = v10);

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

    f28();

    return a4;

}

const v34 = f2(v0, f2, v0);

try { v34.toArray(); } catch (e) {}

%OptimizeMaglevOnNextCall(f2);

f2(Int16Array, Int16Array, v34);