
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /t(ab|cde)\1/dvsgiy;

function f1(a2, a3) {

    function f4(a5, a6) {

        return a2;

    }

    new Worker(f4, { type: "function" });

}

v0[Symbol.toPrimitive] = f1;

class C13 {

    [v0];

}