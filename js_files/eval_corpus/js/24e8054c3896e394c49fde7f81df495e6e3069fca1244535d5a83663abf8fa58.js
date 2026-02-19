
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -65537;

class C1 {

}

function f2(a3, a4) {

    function f5(a6) {

        ({"g":v0,...f2} = C1);

        return a4;

    }

    a3.onmessage = f5;

    return C1;

}

new Worker(f2, { type: "function" });