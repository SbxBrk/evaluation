
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { ("NFD").codePointAt(); } catch (e) {}

([-58284,14,-1073741824,7947,-1,255]).toSpliced();

[1000000000.0,-3.0];

function f21(a22, a23, a24) {

    function f26(a27) {

        const v30 = { [undefined]: undefined };

    }

    this.onmessage = f26;

    ("Z").normalize("NFKD");

}

f21();

const v40 = new Worker(f21, { type: "function" });

v40.terminateAndWait();