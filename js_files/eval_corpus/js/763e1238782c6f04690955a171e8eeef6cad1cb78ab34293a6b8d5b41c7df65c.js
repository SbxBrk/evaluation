
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /\u{12345}\u{23456}/dvi;

function f2(a3, a4) {

    function f5(a6, a7, a8) {

        function f9() {

            /\bJ6UN4(?:a{5,1000000}){3,1000000}xyz?/mdsiy;

            return a8;

        }

        ("p").search(f9);

        return f2;

    }

    const v15 = { type: "function" };

    const v16 = new Worker(f5, v15);

    return v16.getMessage(v15, v16, f2);

}

v1.toString = f2;

class C18 extends Set {

    [v1] = v1;

}