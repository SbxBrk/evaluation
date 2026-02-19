
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

}

function f2(a3, a4, a5) {

    function f6() {

        Float32Array();

        class C9 {

            m(a11) {

            }

            constructor(a13, a14) {

            }

        }

        function F15(a17) {

            if (!new.target) { throw 'must be called with new'; }

        }

        function F19(a21, a22, a23, a24) {

            if (!new.target) { throw 'must be called with new'; }

            try { this(F19, a24, 1.0930548951035331e+307); } catch (e) {}

        }

        F0(F15);

        function f27(a28, a29, a30) {

            return a29 ?? a29;

        }

        return f27;

    }

    ("p").search(f6);

    return a5;

}

const v37 = new Worker(f2, { type: "function" });

v37.getMessage();