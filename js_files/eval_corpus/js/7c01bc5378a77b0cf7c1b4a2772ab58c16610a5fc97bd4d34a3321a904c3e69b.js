
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    a1[3];

    const v6 = undefined ?? undefined;

    class C7 {

    }

    const v8 = C7();

    function f9(a10, a11) {

        a11.length;

        a10[16] = a10;

        a11[16];

        a11[16] = a11;

        a10[16] = a10;

        const v16 = {

            set e(a15) {

            },

            [a10]: v8,

        };

        v16.h = v16;

        return v16;

    }

    f9();

    f9();

    class C19 {

        constructor(a21, a22) {

        }

    }

    %OptimizeFunctionOnNextCall(f9);

    f9(v6, f0);

    C19();

    -16 - -16;

    268435456 + 268435456;

    return f0;

}

const v32 = new Worker(f0, { type: "function" });

v32.getMessage();