
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {

    Float64Array.subarray(f2);

    10n + 10n;

    class C10 {

    }

    const v12 = (257).toSpliced(10n, C10());

    36 - 36;

    function F15(a17, a18, a19) {

        if (!new.target) { throw 'must be called with new'; }

        function f21() {

            Math ? Math : 3923;

            return Math;

        }

        try { a19.every(257); } catch (e) {}

        function f25() {

            function f26() {

                return f26;

            }

            return f26;

        }

    }

    F15(F15, 4294967295n, v12);

    return f2;

}

new Worker(f2, { type: "function" });