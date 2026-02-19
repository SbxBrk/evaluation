
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-2.2250738585072014e-308,1000000000.0,-696884.3924049158,-2.0];

function f1(a2, a3, a4) {

    for (let [i13, i14] = (() => {

            function f5(a6) {

                new Uint8Array(268435439);

            }

            f5();

            return [10, 10];

        })();

        i14;

        (() => {

            async function* f17(a18, a19, a20, a21) {

            }

            f17().next();

            i14--;

        })()) {

    }

    return a4;

}

const v30 = new Worker(f1, { type: "function" });

v30.getMessage();