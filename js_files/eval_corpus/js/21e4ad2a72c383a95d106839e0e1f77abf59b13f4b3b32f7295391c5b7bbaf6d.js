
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

    const v9 = a8.isPrototypeOf(f7);

    let v13 = 4;

    v13--;

    function f15(a16, a17, a18) {

        v9.caller = v9;

        const v20 = Symbol.dispose;

        v20.description;

        Symbol.for(a8);

        v20.description;

        Symbol.for();

        const v27 = {

            [v20]() {

            },

            105: f3,

            get g() {

            },

        };

        using v28 = v27;

        const v43 = {

            [a16](a30, a31) {

            },

            [v13]: a16,

            1073741823: 1.4235232900699353e+306,

            __proto__: BigInt64Array,

            set b(a33) {

            },

            [1172](a35) {

            },

            [9007199254740991](a37) {

            },

            set b(a39) {

            },

            [a16](a41, a42) {

            },

            arguments: v0,

            ...C1,

        };

        v43[1172];

        Object.defineProperty(C6, 1024, { enumerable: true, set: Symbol });

        const v46 = new Uint8ClampedArray();

        new WeakMap(v46);

        return v46;

    }

    %OptimizeFunctionOnNextCall(f15);

    f15(C6, f15, v0);

}

f7(C6);

f7(f7);