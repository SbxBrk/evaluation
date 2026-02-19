
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    const v4 = new Uint16Array(a1, a1, a2);

    function f5(a6, a7) {

        function f9(a10, a11, a12) {

            for (const v14 in [33178,-1538714954,-536870912,288788482,-4096]) {

                Array[v14];

            }

            return a1;

        }

        f9();

        f9();

        %OptimizeFunctionOnNextCall(f9);

        f9();

        return f0;

    }

    v4.valueOf = f5;

    v4[984] = v4;

    return f0;

}

new Worker(f0, { type: "function" });

function f23(a24, a25) {

    return a24;

}

new Worker(f23, { type: "function" });