
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v2 = Symbol.dispose;

    const v15 = {

        [v2]() {

            const v4 = /(D)/mdv;

            const v5 = /xyz{1,}/mus;

            function f6(a7) {

                return -447068840;

            }

            v5[Symbol.toPrimitive] = f6;

            const v10 = { __proto__: v5 };

            const v12 = constructor();

            v12.encodeURIComponent(v12).split(v4, v10);

        },

    };

    using v16 = v15;

    return v16;

}

f0();