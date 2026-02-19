
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Math.acosh();

function f3(a4, a5, a6) {

    for (let v7 = 0; v7 < 5; v7++) {

        function f8(a9, a10, a11) {

            typeof a10;

            const v14 = Symbol.dispose;

            const v16 = {

                value: a4,

                [v14]() {

                },

            };

            using v17 = v16;

            return a4;

        }

        f8(f8, f8);

        try { ("55855").repeat(v1); } catch (e) {}

    }

    return f3;

}

const t19 = f3(f3, f3, v1);

t19();

%OptimizeFunctionOnNextCall(f3);

f3();