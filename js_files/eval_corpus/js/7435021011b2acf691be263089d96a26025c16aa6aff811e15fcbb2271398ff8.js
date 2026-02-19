
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {

    function f3() {

        const v4 = [4,-61572,9,1957989437,1073741824,128,-2];

        for (let v5 = 0; v5 < 5; v5++) {

            const v6 = !v4;

            v6 && v6;

            ArrayBuffer();

            const v10 = {};

            v4();

            function f12() {

                class C13 {

                }

                Array();

                return Array;

            }

            /()[^123](?:a?)+/udi;

            function f17() {

                let v19 = 23588;

                v19 /= 3923;

                Math >= 3923;

                return 3923;

            }

            f17();

            f17();

            f17();

            f12();

            v4 || v4;

        }

        return v4;

    }

    f3();

    f3();

    %OptimizeMaglevOnNextCall(f3);

    return f3();

}

new Worker(f2, { type: "function" });

function f33() {

}

new Worker(f33, { type: "function" });