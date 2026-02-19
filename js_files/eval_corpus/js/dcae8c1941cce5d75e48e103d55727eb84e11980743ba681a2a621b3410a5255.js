
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    function f1(a2) {

        function f3() {

            const v4 = [4,-61572,9,1957989437,1073741824,128,-2];

            for (let v5 = 0; v5 < 5; v5++) {

                !(!v4[v5]) || v4;

            }

            return v4;

        }

        const v10 = f3();

        f3();

        %OptimizeMaglevOnNextCall(f3);

        f3();

        return v10;

    }

    new Worker(f1, { type: "function" });

    return f0;

}

f0();

f0();