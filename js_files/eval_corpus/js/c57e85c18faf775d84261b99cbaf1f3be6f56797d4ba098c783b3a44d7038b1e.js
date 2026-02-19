
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

class C1 {

    static {

        function f3() {

            function f5(a6) {

                C0["toString"](..."toString", this, this, this);

                return a6;

            }

            this.onmessage = f5;

            return f3;

        }

        new Worker(f3, { type: "function" });

    }

}