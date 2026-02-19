
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {

    /(?<a>(?<b>(?<c>(?<d>.).).).)/udg.test(a3);

    return a4;

}

function f7(a8, a9, a10) {

    function f11(a12, a13, a14) {

        const v15 = a14(f7, a14);

        v15(v15, a13, v15, a12);

        try {

            f7(Date, Uint8ClampedArray, f11);

        } catch(e18) {

        }

        return f2;

    }

    f11(f11, f11, f2);

    return a8;

}

f7(Uint8ClampedArray, f7, f2);