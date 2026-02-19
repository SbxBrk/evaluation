
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v1 = `

        function f2() {

            class C3 {

            }

            const v4 = new C3();

            new Float64Array(v4, v1, Float64Array);

            const v7 = v4.toString();

            v7.search(v7);

            return f0;

        }

        f2();

        f2();

        %OptimizeMaglevOnNextCall(f2);

        f2();

    `;

    eval(v1);

    return eval;

}

const v17 = new Worker(f0, { type: "function" });

v17.getMessage(f0, f0, Worker, f0);