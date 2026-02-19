
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        const v5 = [a2,a2,a2,a2,a2];

        [v5];

        /a?a(?:b)(a\b!?)/mdsgy;

        return v5;

    }

    for (let v8 = 0; v8 < 5; v8++) {

        ("p").search(f4);

    }

    return f4;

}

const v14 = new Worker(f0, { type: "function" });

v14.getMessage();