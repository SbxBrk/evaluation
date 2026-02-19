
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

}

function F2(a4, a5) {

    if (!new.target) { throw 'must be called with new'; }

}

function f6(a7, a8) {

    const v10 = Symbol.dispose;

    const v12 = {

        value: F0,

        [v10]() {

        },

    };

    using v13 = v12;

    return v13;

}

Object.defineProperty(F2, "valueOf", { writable: true, configurable: true, enumerable: true, value: f6 });

for (let i = 0; i < 100; i++) {

    F2 | 3;

}