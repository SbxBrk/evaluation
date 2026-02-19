
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[512,-19068];

[9007199254740991,-1609450367,-65537,6,-1667584229,-5];

[6,2147483648,268435439,-1,-24056,16,536870912,-12];

const v3 = [0.4249882164808484,-2.3516439619026226,457787.88181384397,-440.666022072626,-1000000000000.0,451.18078126750356,-1.7976931348623157e+308,4.0,3.0,923577.6880677429];

[5.0,1000.0,1000000000.0,1000000.0];

[1000.0,Infinity,-1e-15,-1.115482191952795e+308,-2.0,1.7976931348623157e+308,1000.0,-9.627799928627483e+307];

function f6() {

    return v3;

}

new Int16Array(11);

new Int16Array(1024);

new Uint8ClampedArray(6);

const v16 = [1886204334,1122056680,16,536870889,-1958125868,1866018050,2147483649];

Uint8Array.g = f6;

Uint8Array.g = Uint8Array;

const v19 = new Uint8Array(512);

new Uint16Array(127);

const v24 = `

    function f25(a26, a27, a28) {

        for (let i31 = 0, i32 = 10;

            i32;

            (() => {

                const v36 = this.console;

                const v37 = %WasmArray();

                v36.profile();

                i32--;

            })()) {

        }

        return Uint8Array;

    }

    const v44 = [-4.0,-2.533325268632362,-1000000.0,-435061.35461843235,459299.3065847275,0.6031375177780891];

    %PrepareFunctionForOptimization(f25);

    f25(v16, v19, v44);

    new Worker(f25, { type: "function" });

`;

eval(v24).getMessage();