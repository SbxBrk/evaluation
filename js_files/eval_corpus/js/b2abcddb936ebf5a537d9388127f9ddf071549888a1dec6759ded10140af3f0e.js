
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [3.0,4.0];

class C1 {

}

function f3(a4, a5) {

    return a5;

}

class C6 {

}

function f7(a8) {

    const v9 = a8.isPrototypeOf();

    function f15(a16, a17, a18) {

        v9.caller = v9;

        const v20 = Symbol.dispose;

        v20.description;

        Symbol.for();

        const v25 = {

            [v20]() {

            },

            105: f3,

            get g() {

                return v9;

            },

        };

        Object.seal(a18);

        using v28 = v25;

        const v45 = {

            [a16](a30, a31) {

            },

            [4]: a16,

            1073741823: 1.4235232900699353e+306,

            __proto__: BigInt64Array,

            set g(a33) {

            },

            105: 0,

            set b(a35) {

            },

            [1172](a37) {

            },

            [9007199254740991](a39) {

            },

            set b(a41) {

            },

            [a16](a43, a44) {

            },

            arguments: v0,

            ...C1,

        };

        Object.defineProperty(C6, 1024, { enumerable: true, set: Symbol });

        new Uint8ClampedArray(C1, a8, 9007199254740991);

        new WeakMap();

        return BigInt64Array;

    }

    %OptimizeFunctionOnNextCall(f15);

    return f15();

}

f7(C6);

f7(f7);