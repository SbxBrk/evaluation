
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [9007199254740991,-2147483649,10,4294967296,127,128,-20460,9007199254740990,-3];

function f1(a2, a3, a4) {

    function f5(a6) {

        for (let v7 = 0; v7 < 5; v7++) {

            const t4 = {};

            t4.e = v0;

            const t6 = {};

            t6.d = a3;

        }

        return eval(a6);

    }

    return a2;

}

new Worker(f1, { type: "function" });