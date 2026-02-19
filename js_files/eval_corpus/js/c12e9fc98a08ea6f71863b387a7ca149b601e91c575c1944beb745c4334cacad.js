
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 5; v4++) {

        const v6 = {};

        for (let i9 = 0, i10 = 10;

            i9 < i10;

            (() => {

                const v14 = i10 >>> i10;

                v14 & v14;

                i9++;

            })()) {

        }

        const v20 = typeof v6.e;

        try { v20(); } catch (e) {}

        v20 === "number";

        Math.ceil(v4);

        try {

            using v26 = {};

        } catch(e27) {

        }

    }

    return a1;

}

const v30 = { type: "function" };

const v31 = new Worker(f0, v30);

v31.getMessage(v30, v31, "function", f0, v31);