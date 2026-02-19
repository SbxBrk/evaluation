
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    return f0;

}

new Worker(f0, { type: "function" });

const v9 = new Int16Array(58);

async function f10(a11, a12) {

    for (const v13 of v9) {

        for (const v14 in v13) {

            await using v16 = {};

        }

    }

    return f10;

}

f10(v9, Int16Array);

for (let i20 = -41383, i21 = 10; i21; i21--) {

}