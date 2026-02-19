
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        /(x)(x)(x)\1*/msgi;

        return a1;

    }

    for (let v6 = 0; v6 < 5; v6++) {

        ("p").search(f4);

    }

    return f0;

}

const v12 = new Worker(f0, { type: "function" });

v12.getMessage();