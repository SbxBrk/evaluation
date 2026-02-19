
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [NaN,-4.0];

function* f1(a2, a3, a4) {

    for (let v5 = 0; v5 < 5; v5++) {

        const t3 = {};

        t3.d = v0;

        const v7 = /Z()D{z}?/mdi;

        const v8 = {};

        function f9(a10, a11) {

            return v8;

        }

        using v12 = v8;

        yield v7;

    }

    function F14() {

        if (!new.target) { throw 'must be called with new'; }

    }

    const v16 = F14();

    for (let [i20, i21] = (() => {

            4294967296 <= 4294967296;

            return [0, 4294967296];

        })();

        i20;

        ) {

    }

    function f26(a27, a28, a29, a30) {

        return v16;

    }

    f26(F14, f1, v0, f1);

    return f26;

}

const v32 = f1(f1, v0, v0);

try { v32.toArray(f1, v32); } catch (e) {}

%OptimizeMaglevOnNextCall(f1);

f1();