
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    function f5() {

        const v7 = { maxByteLength: 1000 };

        const v8 = [NaN,0.7158229625877318,Infinity,-714130.8683171929,3.0,89.88312061607235,1000000000000.0,Infinity];

        function f10(a11, a12) {

            a11 | a11;

            -(-(a12 | (a12 ?? a11)));

            const v18 = {};

            try { v18(1.8237972051247713); } catch (e) {}

        }

        a3();

        const v22 = new Int16Array();

        Uint16Array(v22, v8, 64, Uint16Array);

        const v25 = {};

    }

    for (let v26 = 0; v26 < 5; v26++) {

        ("p").search(f5);

    }

}

const v32 = new Worker(f1, { type: "function" });

v32.getMessage();