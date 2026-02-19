
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    function f5() {

        const v8 = {

            valueOf() {

                return /\p{Script_Extensions=Greek}a(?!bbb|bb)c(?<=)[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf]?/udsgi;

            },

        };

        return a3;

    }

    for (let v9 = 0; v9 < 5; v9++) {

        ("p").search(f5);

    }

    return "function";

}

const v13 = { type: "function" };

const v14 = new Worker(f1, v13);

v14.getMessage(v14, f1, v14, Worker, v13);