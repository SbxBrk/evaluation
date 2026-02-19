
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    return a2;

}

function f4(a5, a6) {

    const v7 = `

        const v9 = ([3.9903343238682636e+307,-1.2387443806953908e+308,1.6433030476697029e+308]).toLocaleString();

        9007199254740992n * 9007199254740992n;

        function f12(a13, a14, a15) {

            return v9;

        }

        const v16 = {};

        function f17(a18) {

            return f17;

        }

        f17();

    `;

    eval(v7);

    return a6;

}

new Worker(f4, { type: "function" });

new Worker(f0, { type: "function" });