
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int16Array();

function f4() {

    return 1000;

}

function f5(a6, a7, a8) {

    function f9() {

        v3[-2] = f5(f4, Uint8ClampedArray);

        %VerifyType(1000);

        /ab|c/dvi;

        /t/mdvgi;

        /k(a)\1Hab\b\d\bcd/mdsg;

        const v16 = { [1467691842n]: -65536n };

        return a8;

    }

    ("p").search(f9);

    return a8;

}

const v21 = { type: "function" };

const v22 = new Worker(f5, v21);

v22.getMessage(v3, v21, Worker);