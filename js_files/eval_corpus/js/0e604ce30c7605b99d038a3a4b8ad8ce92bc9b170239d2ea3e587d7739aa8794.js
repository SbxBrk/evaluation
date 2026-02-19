
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 10; v4++) {

        class C5 {

        }

    }

    class C7 {

    }

    for (const v8 in C7) {

        C7[v8] /= 4096;

    }

    return a3;

}

const v12 = new Worker(f0, { type: "function" });

v12.getMessage("function", "function", "function", v12, v12);