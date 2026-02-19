
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        return a3;

    }

    const v5 = `

        %OptimizeFunctionOnNextCall(f4);

    `;

    eval(v5.toUpperCase(f0, v5, v5, f4));

    return a2;

}

const v12 = new Worker(f0, { type: "function" });

v12.getMessage();