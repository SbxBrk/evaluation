
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    try {

        f0();

    } catch(e2) {

        function f3(a4, a5) {

            return e2;

        }

        const v8 = { type: "function" };

        function f9() {

            return f3;

        }

        function f10(a11) {

            return f0;

        }

        Object.defineProperty(v8, "flushDenormals", { configurable: true, enumerable: true, get: f9, set: f10 });

        new Worker(f3, v8);

    }

    return f0;

}

f0();