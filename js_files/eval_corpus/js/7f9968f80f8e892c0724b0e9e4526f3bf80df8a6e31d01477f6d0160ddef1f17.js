
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        function f5(a6) {

            function f8(a9) {

                return a3;

            }

            this.onmessage = f8;

            return f5;

        }

        new Worker(f5, { type: "function" });

        return f5;

    }

    class C14 extends f4 {

    }

    new C14();

    return f0;

}

const v16 = f0();

v16(f0, f0, v16);