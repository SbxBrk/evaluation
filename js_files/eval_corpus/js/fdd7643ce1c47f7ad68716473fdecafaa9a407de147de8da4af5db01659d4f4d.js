
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        const v8 = { maxByteLength: 1000 };

        const v9 = [NaN,0.7158229625877318,Infinity,-714130.8683171929,3.0,89.88312061607235,1000000000000.0,Infinity];

        const v12 = new Int16Array(64);

        Uint16Array(v12, v9, 64, Uint16Array);

        const v15 = { [1467691842n]: -65536n };

    }

    for (let v16 = 0; v16 < 5; v16++) {

        ("p").search(f4);

    }

}

const v22 = new Worker(f0, { type: "function" });

v22.getMessage();