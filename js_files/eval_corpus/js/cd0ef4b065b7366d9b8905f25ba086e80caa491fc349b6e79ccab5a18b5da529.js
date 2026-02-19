
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3, a4) {

    const v14 = {

        set h(a6) {

            async function* f7(a8, a9, a10, a11) {

                await using v13 = {};

                return a6;

            }

        },

    };

    return f0;

}

const v15 = [f0,f0];

const v18 = f0.toString().split.constructor;

try { v18(v15); } catch (e) {}