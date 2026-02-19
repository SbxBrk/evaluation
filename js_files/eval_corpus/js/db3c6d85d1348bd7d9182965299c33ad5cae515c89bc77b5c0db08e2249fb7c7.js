
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        /[n\P{Decimal_Number}+]/mdviy;

        /xyz{1,}^xxx$/vgy;

    `;

    return eval(v4);

}

const v12 = new Worker(f0, { type: "function" });

v12.getMessage();