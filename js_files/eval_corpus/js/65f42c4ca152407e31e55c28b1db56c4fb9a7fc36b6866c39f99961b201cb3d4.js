
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = `

    function f2(a3, a4, a5) {

        new Int8Array(178088607);

        Array(2538).shift();

        const v13 = [-65537,6,268435456,-9007199254740992,1194821931,413364799,-11];

        function f14() {

            for (const v15 of v13) {

                try { f14.toLocaleString(Int8Array, v15); } catch (e) {}

            }

            return Int8Array;

        }

        f14();

        f14();

        class C19 {

        }

        C19();

    }

    new Worker(f2, { type: "function" });

`;

eval(v1).getMessage();