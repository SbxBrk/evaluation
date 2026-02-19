
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /DjM?/ugy;

function f1() {

    function f2(a3) {

    }

    const v7 = 3 ? 3 : Array;

    let v8 = 10;

    for (;

        (() => {

            Uint32Array[4] = v7;

            return v8--;

        })();

        ) {

    }

    v0.compile();

    %PrepareFunctionForOptimization(f2);

}

new Worker(f1, { type: "function" });

[7403,130671602];