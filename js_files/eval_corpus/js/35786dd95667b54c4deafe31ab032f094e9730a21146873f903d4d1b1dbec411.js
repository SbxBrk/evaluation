
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    return a2;

}

function f4(a5, a6) {

    const v7 = `

        function f8(a9, a10, a11) {

            return a11;

        }

    `;

    function f13() {

        for (let v14 = 0; v14 < 5; v14++) {

            constructor();

        }

        return f13;

    }

    f13();

    f13();

    %OptimizeMaglevOnNextCall(f13);

    f13();

    eval(v7);

    return v7;

}

new Worker(f4, { type: "function" });

new Worker(f0, { type: "function" });