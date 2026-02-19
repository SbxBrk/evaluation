
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    eval();

    class C5 {

        #p(a7, a8) {

            this.valueOf = f0;

        }

    }

    return f0;

}

new Worker(f0, { type: "function" });