
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {

    function f4(a5) {

        Uint16Array(187);

        f1();

        a2 + 187;

        return 187;

    }

    a2.onmessage = f4;

    return f4;

}

new Worker(f1, { type: "function" });