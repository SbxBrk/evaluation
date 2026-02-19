
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        /\u{12345}\u{23456}/dvi;

        const v7 = { maxByteLength: 1000 };

        function F8(a10, a11) {

            if (!new.target) { throw 'must be called with new'; }

        }

        new F8(F8, F8);

        function f13(a14, a15, a16) {

        }

        const v17 = {};

    }

    for (let v18 = 0; v18 < 5; v18++) {

        ("p").search(f4);

    }

}

const v24 = new Worker(f0, { type: "function" });

v24.getMessage();