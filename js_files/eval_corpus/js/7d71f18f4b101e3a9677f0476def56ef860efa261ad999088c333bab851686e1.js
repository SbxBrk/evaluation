
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1886204334,1122056680,16,536870889,-1958125868,1866018050,2147483649];

Uint8Array.g = Uint8Array;

const v3 = new Uint8Array(512);

new Uint16Array(127);

const v8 = `

    function f9(a10, a11, a12) {

        for (let i15 = 0, i16 = 10;

            i16;

            (() => {

                const v20 = this.console;

                const v21 = %WasmArray();

                v20.profile();

                i16--;

            })()) {

        }

        return Uint8Array;

    }

    const v28 = [-4.0,-2.533325268632362,-1000000.0,-435061.35461843235,459299.3065847275,0.6031375177780891];

    %PrepareFunctionForOptimization(f9);

    f9(v0, v3, v28);

    new Worker(f9, { type: "function" });

`;

eval(v8).getMessage();