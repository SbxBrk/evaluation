
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-8.546249996886392,665718.040825529,-24055.35740606673,1000000000000.0,-5.0,-331.3152162526443,1.7976931348623157e+308,-2.0,-684456.1509860441];

let v1 = -22225;

const v2 = v1--;

const v3 = `

    function f4(a5, a6, a7) {

        for (let v10 = 0; v10 < 1000; v10++) {

            this.console;

            const v13 = %WasmArray();

        }

    }

    new Worker(f4, { type: "function" });

`;

eval(v3).terminateAndWait;

[-65537,6,268435456,-9007199254740992,1194821931,413364799,-11];

[1953453240,1928956834,-51559,12,1,-926031438,1259241974];

-44817 === -44817;

let v25 = 8;

for (let v26 = 0; v26 < 5; v26++) {

    function f27() {

        for (let v28 = 0; v28 < 5; v28++) {

            v28++;

            v25 / v25;

            const v31 = v25++;

            const v32 = v28 % v25;

            try { v32(f27, v31, v25, v32); } catch (e) {}

            function f34(a35, a36, a37) {

            }

        }

    }

    f27();

    const v41 = new BigUint64Array(128);

    async function f42(a43, a44, a45, a46) {

        const v47 = %WasmArray();

    }

    f42(v2, v41, v41, v2);

    %OptimizeFunctionOnNextCall(f27);

}