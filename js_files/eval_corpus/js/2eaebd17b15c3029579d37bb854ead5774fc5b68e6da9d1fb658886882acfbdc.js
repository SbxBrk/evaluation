
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        f4.toLocaleString().replace(/(?:a+)*(?<a>.)*/udsi);

        return f0;

    }

    return f4();

}

const v12 = new Worker(f0, { type: "function" });

v12.getMessage();