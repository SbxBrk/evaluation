
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6) {

    function f7() {

        const v9 = {

            maxByteLength: 1000,

            type: "getInt8",

            maxByteLength: 1000,

            type: "bigint",

            105: 1.8237972051247713,

        };

        const v10 = [NaN,0.7158229625877318,Infinity,-714130.8683171929,3.0,89.88312061607235,1000000000000.0,Infinity];

        function f12(a13, a14) {

            a13 | a13;

            a13 ?? a13;

            const v18 = -(a14 | a14);

            -v18;

            const v20 = {};

            try { v20(v18); } catch (e) {}

        }

        Uint8Array();

        const v25 = new Int16Array();

        Uint16Array(v25, v10, 64, Uint16Array);

        const v28 = {};

    }

    for (let v29 = 0; v29 < 5; v29++) {

        ("p").search(f7);

    }

}

const v35 = new Worker(f3, { type: "function" });

v35.getMessage();