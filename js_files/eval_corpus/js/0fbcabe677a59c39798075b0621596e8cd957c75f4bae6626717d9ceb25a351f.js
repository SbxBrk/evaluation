
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {

    return a2;

}

class C4 {

}

function f5(a6) {

    const v7 = a6.isPrototypeOf();

    function f13(a14, a15, a16) {

        v7.caller = v7;

        const v18 = Symbol.dispose;

        const v19 = v18.description;

        Symbol.for();

        const v23 = {

            [v18]() {

            },

            105: f1,

            get g() {

                return this;

            },

        };

        Object.seal(Symbol);

        using v26 = v23;

        const v43 = {

            [a14](a28, a29) {

            },

            [4]: a14,

            1073741823: 1.4235232900699353e+306,

            __proto__: BigInt64Array,

            set g(a31) {

            },

            105: 0,

            ...1172,

            set b(a33) {

            },

            [1172](a35) {

            },

            [9007199254740991](a37) {

            },

            set b(a39) {

            },

            [a14](a41, a42) {

            },

        };

        Object.defineProperty(C4, 1024, { enumerable: true, set: Symbol });

        new Uint8ClampedArray(v19, 1172, 9007199254740991);

        new WeakMap();

        return 1172;

    }

    %OptimizeFunctionOnNextCall(f13);

    return f13();

}

f5(C4);

f5(f5);