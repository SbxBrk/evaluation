
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        /\ud808\udf45*XkD(?:a+)*[\cA]*/dvs;

    `;

    eval(v4);

    return f0;

}

const v10 = { type: "function" };

const v11 = new Worker(f0, v10);

v11.getMessage(f0, v11, f0, v10);