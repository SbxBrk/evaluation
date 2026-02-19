
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        a1?.[8];

        -2 ?? (-2 ?? a3);

        f4 | -2;

        /H\w|\d/mudsiy;

        /(?<a>.)\k<a>/musg;

        /(?: foo )(?:ab|cde)/ugiy;

        return f0;

    }

    for (let v13 = 0; v13 < 5; v13++) {

        ("p").search(f4);

    }

    return f0;

}

const v18 = { type: "function" };

const v19 = new Worker(f0, v18);

v19.getMessage(v18);