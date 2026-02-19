
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {

}

function f6(a7, a8) {

    function f9() {

        for (let v10 = 0; v10 < 5; v10++) {

            function f12() {

                BigUint64Array.length;

            }

            %OptimizeMaglevOnNextCall(f12);

            f12();

        }

    }

    f9();

    f9();

}

new Worker(f6, { type: "function" });

new Worker(f2, { type: "function" });