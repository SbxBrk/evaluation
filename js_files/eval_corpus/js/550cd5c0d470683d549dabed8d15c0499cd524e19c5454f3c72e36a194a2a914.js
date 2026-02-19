
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    return f0;

}

const v2 = [f0,f0,f0,[f0]];

class C3 {

    toString(a5) {

        function f6(a7, a8, a9) {

            function f11(a12) {

                a5 instanceof a12;

                return a7;

            }

            this.onmessage = f11;

            return this;

        }

        const v16 = [Worker,Worker,v2];

        new Worker(f6, { arguments: v16, type: "function" });

    }

}

const v19 = new C3();

([-10,4294967296]).with(v19);