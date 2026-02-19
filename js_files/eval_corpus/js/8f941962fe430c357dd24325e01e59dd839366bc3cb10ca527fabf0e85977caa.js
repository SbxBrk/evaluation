
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    return f1;

}

function f2(a3, a4) {

    function f5(a6, a7) {

        const v8 = {};

        try { v8(); } catch (e) {}

    }

    function f11(a12) {

        let v13;

        try { v13 = f1(); } catch (e) {}

        v13.name;

        function* f16(a17, a18, a19) {

            try { a18(this, a19, a17); } catch (e) {}

            f16 >= 1.0 ? f16 : 1.0;

            yield* "localeCompare";

            return a12;

        }

        return this;

    }

    return this;

}

new Worker(f2, { type: "function" });