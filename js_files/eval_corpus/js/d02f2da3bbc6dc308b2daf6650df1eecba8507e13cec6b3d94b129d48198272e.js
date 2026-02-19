
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {

    const v4 = new Uint16Array();

    function f5(a6, a7) {

        function f8(a9, a10, a11) {

            for (const v13 in [33178,-1538714954,-536870912,288788482,-4096]) {

                const v15 = this.console;

                v15.profileEnd(a6, a2);

                v15.profile();

            }

            return v4;

        }

        f8(Uint16Array, a7, a7);

        return f1;

    }

    v4.valueOf = f5;

    v4[984] = v4;

}

new Worker(f1, { type: "function" });

function f23(a24, a25) {

    return a24;

}

new Worker(f23, { type: "function" });