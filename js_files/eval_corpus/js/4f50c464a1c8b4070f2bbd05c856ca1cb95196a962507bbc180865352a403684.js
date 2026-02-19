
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

            this.parseInt(256n);

            v13.description;

            return /Qh[xyz]\p{Nd}/musgy;

        }

    `;

    eval(v5);

    return a3;

}

const v23 = { type: "function" };

const v24 = new Worker(f1, v23);

v24.getMessage(f1, v23, f1, 97, Worker);