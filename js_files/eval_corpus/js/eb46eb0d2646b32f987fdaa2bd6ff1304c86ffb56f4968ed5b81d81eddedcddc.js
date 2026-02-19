
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5, a6) {

    if (!new.target) { throw 'must be called with new'; }

    this.f = a6;

}

const v7 = new F3(-2147483647, 2147483649);

const v8 = new F3(-31692, -31692);

const v9 = [F3,v8,-31692,v7];

function f10(a11, a12) {

    const v13 = { c: v9 };

    function f14(a15) {

        return a15;

    }

    const v18 = [v13];

    new Worker(f14, { arguments: v18, type: "function" });

    return v18;

}

f10(-2147483647, f10(v8, f10));