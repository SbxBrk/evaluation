
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [2,-9223372036854775808,15,5,-39213,64,1728365294];

function f2(a3, a4, a5) {

    try { v1.toString(); } catch (e) {}

    function f9(a10, a11, a12) {

    }

    const v13 = f9();

    const v14 = f9();

    const v16 = Set();

    function f17() {

        let [v18] = v16;

        const v19 = {};

        f17(f17, v18, v14);

        const v22 = v19["p"]();

        let v23;

        try { v23 = v22.valueOf(v18, v16, v13); } catch (e) {}

        v23 >>> v23;

    }

    v1 - NaN;

}

const v29 = new Worker(f2, { type: "function" });

/(aT)/mudgiy[Float64Array];

const v52 = { type: "function" };

v29.postMessage(5);