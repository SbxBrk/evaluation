
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];

class C1 {

}

function f3(a4, a5) {

    return a4;

}

class C6 {

}

function f7(a8) {

    const v9 = a8.isPrototypeOf(a8);

    let v12 = 4;

    v12--;

    function f14(a15, a16, a17) {

        v9.caller = v9;

        const v19 = Symbol.dispose;

        v19.description;

        Symbol.for();

        v19.description;

        const v23 = Symbol.for();

        const v26 = {

            [v19]() {

            },

            105: f3,

            get g() {

                return v23;

            },

        };

        using v27 = v26;

        const v42 = {

            [a15](a29, a30) {

            },

            [v12]: a15,

            1073741823: 1.4235232900699353e+306,

            set b(a32) {

            },

            [1172](a34) {

            },

            [9007199254740991](a36) {

            },

            set b(a38) {

            },

            8: C6,

            d: v0,

            c: C1,

            [a15](a40, a41) {

            },

            ...C1,

        };

        v42[1172];

        Object.defineProperty(C6, 1024, { enumerable: true, set: Symbol });

        new Uint8ClampedArray();

        new WeakMap();

        return 1.4235232900699353e+306;

    }

    %OptimizeFunctionOnNextCall(f14);

    f14(v12, C6, f14);

    return f7;

}

f7(C6);

f7(f7);

for (let i53 = -6, i54 = 10; i54; i54--) {

}