
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

}

const v2 = new F0();

function f4(a5, a6) {

    return a5;

}

class C7 {

}

function f8(a9) {

    const v10 = a9.isPrototypeOf(a9, F0);

    function f16(a17, a18, a19) {

        v10.caller = v10;

        const v20 = Symbol.dispose;

        const v21 = v20.description;

        const v25 = {

            [v20]() {

            },

            [Symbol]() {

            },

            [9007199254740991]: v21,

            105: f4,

            get g() {

                return this;

            },

        };

        Object.seal(Object);

        using v28 = v25;

        const v48 = {

            [a17](a30, a31) {

            },

            [v2](a33, a34, a35, a36) {

            },

            [4]: a17,

            1073741823: 1.4235232900699353e+306,

            __proto__: BigInt64Array,

            set b(a38) {

            },

            [1172](a40) {

            },

            [9007199254740991](a42) {

            },

            set b(a44) {

            },

            [a17](a46, a47) {

            },

        };

        Object.defineProperty(C7, 1024, { enumerable: true, set: Symbol });

        new Uint8ClampedArray();

        const v52 = new WeakMap();

        const v54 = { maxByteLength: 1073741825 };

        return v52;

    }

    %OptimizeFunctionOnNextCall(f16);

    f16(1.4235232900699353e+306, a9, F0);

    return 1172;

}

f8(C7);

f8(f8);