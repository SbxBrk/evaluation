
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {

    const v5 = new Uint16Array();

    function f6(a7, a8) {

        function f10(a11, a12, a13) {

            for (const v15 in [33178,-1538714954,-536870912,288788482,-4096]) {

                const v19 = {

                    [Symbol]() {

                        this.m(this, a12, v15);

                    },

                };

                Array[v15];

                a3 = a11;

                1842441501 instanceof f10;

            }

            return Uint16Array;

        }

        f10();

        f10();

        async function f24(a25, a26) {

            return await a26;

        }

        f24();

        return f10;

    }

    v5.valueOf = f6;

    v5[984] = v5;

    return f1;

}

new Worker(f1, { type: "function" });

function f33(a34, a35) {

    return a35;

}

new Worker(f33, { type: "function" });