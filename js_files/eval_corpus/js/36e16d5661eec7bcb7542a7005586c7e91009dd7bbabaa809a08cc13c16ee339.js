
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [NaN,-4.0];

function* f2(a3, a4, a5) {

    const v6 = a5.toString();

    function f7(a8, a9, a10) {

        return a3;

    }

    %OptimizeFunctionOnNextCall(f7);

    for (let v11 = 0; v11 < 5; v11++) {

        const v12 = /Z()D{z}?/mdi;

        const v14 = {

            next() {

            },

        };

        function f15(a16, a17) {

            return v14;

        }

        Math.sinh(f7);

        f15(v0, v6);

        using v21 = v14;

        yield v12;

        ({"b":a4,"d":Int16Array,"h":a5,} = v14);

    }

    function F23() {

        if (!new.target) { throw 'must be called with new'; }

    }

    const v25 = F23();

    for (let [i29, i30] = (() => {

            4294967296 <= 4294967296;

            return [0, 4294967296];

        })();

        i29;

        ) {

    }

    function f35(a36, a37, a38, a39) {

        return v25;

    }

    return f35(v0);

}

const v41 = f2(v0, f2, v0);

try { v41.toArray(); } catch (e) {}

%OptimizeMaglevOnNextCall(f2);

f2();