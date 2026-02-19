
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    function f3(a4, a5) {

        class C6 {

        }

        const v8 = new Float64Array();

        v8.__proto__ = C6;

        return v8;

    }

    new Worker(f3, { type: "function" });

    return a2;

}

f0();

f0();