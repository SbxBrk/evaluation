
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v5 = new Date();

    const v7 = [v5.setFullYear()];

    v7 || v7;

    !v7;

    const v10 = [];

    function f11() {

        const v12 = [4,-61572,9,1957989437,1073741824,128,-2];

        for (let v13 = 0; v13 < 5; v13++) {

            v13 | v13;

            const v15 = v12 != v12;

            v15 && v15;

        }

        return v12;

    }

    f11();

    f11();

    return v10;

}

const v22 = new Worker(f0, { type: "function" });

v22.getMessage(f0);