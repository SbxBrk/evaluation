
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = { __proto__: "-9" };

function F9() {

    if (!new.target) { throw 'must be called with new'; }

}

function F13(a15, a16) {

    if (!new.target) { throw 'must be called with new'; }

}

function f17(a18, a19) {

    const v21 = Symbol.dispose;

    const v27 = {

        value: F9,

        o() {

        },

        [v21]() {

            class C26 {

                static [2147483649n] = 0n;

            }

        },

    };

    using v28 = v27;

    v28.__lookupSetter__;

}

Object.defineProperty(F13, "valueOf", { writable: true, configurable: true, enumerable: true, value: f17 });

for (let i = 0; i < 100; i++) {

    F13 | 3;

}