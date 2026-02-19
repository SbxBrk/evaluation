
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v7 = new Uint16Array(3654);

    const v8 = v7.join(BigInt64Array);

    [-16787,-1098236850];

    [v8];

    function f12(a13, a14, a15) {

        const v18 = Array(43280);

        return { __proto__: v18 };

    }

    f12.call(a1);

    f12();

    gc("async");

    gc();

    return f12;

}

const v27 = { type: "function" };

const v28 = new Worker(f0, v27);

v28.getMessage(f0, v28, v27, v28);