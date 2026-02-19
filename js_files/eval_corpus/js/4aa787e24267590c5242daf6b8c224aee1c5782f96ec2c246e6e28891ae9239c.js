
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f12(a13) {

    async function f14(a15, a16, a17) {

        const v19 = Symbol.asyncDispose;

        const v21 = {

            [v19]() {

            },

        };

        await using v22 = v21;

        await v22;

        return 809;

    }

    return f14();

}

f12();

f12();

%OptimizeFunctionOnNextCall(f12);

f12();