
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(129);

const v4 = new Uint8ClampedArray();

function f5(a6) {

    function f7() {

        for (let v8 = 0; v8 < 5; v8++) {

        }

        return Int16Array;

    }

    const v9 = f7();

    for (let i11 = 0;

        (() => {

            const v13 = i11 < 9;

            for (const v14 of v2) {

                v4.buffer += v9;

            }

            return v13;

        })();

        i11++) {

    }

    const v19 = Symbol.dispose;

    const v20 = new Uint8ClampedArray(v4, a6);

    v4.__proto__ = v20;

    const v22 = {

        [v19]() {

        },

    };

    using v23 = v22;

    return Uint8ClampedArray;

}

f5(f5(Uint8ClampedArray));

%OptimizeFunctionOnNextCall(f5);

f5();