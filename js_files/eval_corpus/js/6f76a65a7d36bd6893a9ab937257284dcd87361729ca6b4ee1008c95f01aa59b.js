
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    const v5 = `

        function f6(a7, a8) {

            const v10 = new BigInt64Array(97);

            const v12 = Symbol.name;

            let v13;

            try { v13 = Symbol(v12, v10); } catch (e) {}

            v13.description;

            return /Qh[xyz]\p{Nd}/musgy;

        }

    `;

    eval(v5);

    return eval;

}

const v21 = new Worker(f1, { type: "function" });

v21.getMessage();