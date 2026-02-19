
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function F4() {

        if (!new.target) { throw 'must be called with new'; }

    }

    new F4();

    /gpy7QS?/udgiy;

    function F8(a10, a11) {

        if (!new.target) { throw 'must be called with new'; }

    }

    function f12(a13, a14) {

        const v16 = Symbol.dispose;

        const v21 = {

            value: F4,

            [v16]() {

                class C20 {

                    static [2147483649n] = 0n;

                }

            },

        };

        using v22 = v21;

        return v22;

    }

    Object.defineProperty(F8, "valueOf", { writable: true, configurable: true, enumerable: true, value: f12 });

    for (let i = 0; i < 50; i++) {

        F8 | 3;

    }

    return a1;

}

const v28 = new Worker(f0, { type: "function" });

v28.getMessage();