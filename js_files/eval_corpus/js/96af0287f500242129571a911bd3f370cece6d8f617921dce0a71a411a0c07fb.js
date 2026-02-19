
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v1 = `

        function f2() {

            return v1;

        }

        d8.test.verifySourcePositions(f2);

    `;

    eval(v1);

    return v1;

}

const v11 = new Worker(f0, { type: "function" });

v11.getMessage();