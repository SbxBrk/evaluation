
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1073741823,536870889,2147483649,-2147483647,61662,15,-16,6,255];

function f1(a2, a3) {

}

function f5(a6, a7) {

    const v8 = `

        function f9(a10, a11, a12) {

        }

        const v13 = { __proto__: v0 };

    `;

    eval(v8);

}

new Worker(f5, { type: "function" });

new Worker(f1, { type: "function" });