
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {

    const v4 = new Uint16Array();

    function f5(a6, a7) {

        function f9(a10, a11, a12) {

            for (const v14 in [33178,-1538714954,-536870912,288788482,-4096]) {

                const v15 = {};

                function f16() {

                }

                Array[v14];

            }

            return f5;

        }

        f9();

        f9(Uint16Array, a2, a6);

        return f9;

    }

    v4.valueOf = f5;

    v4[984] = v4;

    return f1;

}

new Worker(f1, { type: "function" });

function f24(a25, a26) {

    return a26;

}

new Worker(f24, { type: "function" });