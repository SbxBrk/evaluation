
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [NaN,-4.0];

function* f2(a3, a4, a5) {

    const v6 = a4.toString(Int16Array, a3, a4);

    for (let v7 = 0; v7 < 5; v7++) {

        const v8 = /Z()D{z}?/mdi;

        const v9 = {};

        function f10(a11, a12) {

            return f10;

        }

        f10(v0, v6);

        using v14 = v9;

        yield v8;

        ({"b":a4,"d":Int16Array,"h":a5,} = v9);

    }

    function F16() {

        if (!new.target) { throw 'must be called with new'; }

    }

    F16();

    for (let [i22, i23] = (() => {

            4294967296 <= 4294967296;

            return [0, 4294967296];

        })();

        i23;

        ) {

    }

    function f28(a29, a30, a31, a32) {

    }

    f28();

    return f28;

}

const v34 = f2();

const v35 = v34.return(Int16Array);

%OptimizeMaglevOnNextCall(f2);

f2(v35, v34, Int16Array);