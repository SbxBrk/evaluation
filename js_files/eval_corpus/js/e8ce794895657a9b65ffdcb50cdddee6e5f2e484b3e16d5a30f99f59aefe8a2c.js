
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

}

new F0();

new F0();

/gpy7QS?/udgiy;

function F7(a9, a10) {

    if (!new.target) { throw 'must be called with new'; }

}

function f11(a12, a13) {

    const v15 = Symbol.dispose;

    const v21 = {

        value: F0,

        next() {

        },

        [v15]() {

            const t0 = 354833251;

            t0.c |= 354833251;

            class C20 {

                static [2147483649n] = 0n;

            }

        },

    };

    using v22 = v21;

}

Object.defineProperty(F7, "valueOf", { writable: true, configurable: true, enumerable: true, value: f11 });

[-4096,4294967296];

for (let i = 0; i < 100; i++) {

    F7 | 3;

}