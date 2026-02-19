
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f1(a2, a3, a4) {

    for (let v5 = 0; v5 < 5; v5++) {

        const v6 = {};

        function f7(a8, a9) {

            return v6;

        }

        using v10 = v6;

        yield 8.862371043647107e+307;

        function F13(a15, a16) {

            if (!new.target) { throw 'must be called with new'; }

        }

        ({"b":a3,"d":Int16Array,"h":a4,} = v6);

    }

    function F17() {

        if (!new.target) { throw 'must be called with new'; }

    }

    F17();

    for (let [i23, i24] = (() => {

            4294967296 <= 4294967296;

            return [0, 4294967296];

        })();

        i23;

        ) {

    }

    return f1;

}

const v29 = f1();

try { v29.toArray(v29, v29, v29, Int16Array, f1); } catch (e) {}

%OptimizeMaglevOnNextCall(f1);

f1();