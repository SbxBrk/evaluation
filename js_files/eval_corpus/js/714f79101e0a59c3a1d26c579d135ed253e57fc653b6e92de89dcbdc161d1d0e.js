
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v4 = {

        get f() {

            gc();

            return f0;

        },

    };

    return v4;

}

const v5 = f0();

function f6(a7, a8) {

    return f0;

}

const v11 = [f0,v5];

new Worker(f6, { arguments: v11, type: "function" });