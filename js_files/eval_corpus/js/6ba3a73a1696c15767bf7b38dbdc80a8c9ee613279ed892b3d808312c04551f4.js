
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

    class C2 {

        p(a4, a5) {

        }

    }

    function f6() {

        return a1;

    }

    const t8 = f6.constructor;

    return t8(C2);

}

const v12 = new Worker(f0, { type: "function" });

v12.getMessage();