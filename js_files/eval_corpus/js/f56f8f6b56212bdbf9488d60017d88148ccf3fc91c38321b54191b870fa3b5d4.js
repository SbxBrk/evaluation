
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        class C5 {

            m(a7) {

                function f8(a9, a10) {

                    [-39424,4294967297,-9007199254740991,-11,-21481];

                    Float64Array(a9, C5);

                    function f14(a15) {

                        return f14;

                    }

                    [] = a9;

                    return a10;

                }

                const v16 = {};

            }

        }

        for (const v18 in C5()) {

        }

        const v21 = { [1467691842n]: -65536n };

    }

    for (let v22 = 0; v22 < 5; v22++) {

        ("p").search(f4);

    }

    return f0;

}

const v28 = new Worker(f0, { type: "function" });

v28.getMessage(Worker);