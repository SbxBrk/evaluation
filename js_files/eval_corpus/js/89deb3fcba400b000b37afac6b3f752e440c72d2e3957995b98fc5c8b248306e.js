
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        class C6 {

        }

        [C6,-65536n];

        const v8 = /abc?/musg;

        const v9 = /W/dsgi;

        const v10 = /ab\b\d\bcd/mvsgi;

        function f11(a12, a13) {

            a12.flags.blink().length;

            return f11;

        }

        f11(v9);

        f11(v8);

        %OptimizeMaglevOnNextCall(f11);

        f11(v10);

        return f0;

    }

    ("p").search(f4);

    return f0;

}

const v25 = new Worker(f0, { type: "function" });

v25.getMessage(f0, v25, v25);