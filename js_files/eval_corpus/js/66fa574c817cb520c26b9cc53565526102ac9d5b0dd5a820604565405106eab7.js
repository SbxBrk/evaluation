
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        a3?.[undefined["toString"](..."toString")];

    }

    for (let v9 = 0; v9 < 5; v9++) {

        ("p").search(f4);

    }

    return f4;

}

const v14 = { type: "function" };

const v15 = new Worker(f0, v14);

v15.getMessage(v14);