
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    constructor(a4, a5) {

        function f6() {

            return {};

        }

        const v8 = f6();

        class C9 {

            9 = v8;

        }

        const v10 = new C9();

        function f11(a12, a13) {

            function f14(a15) {

            }

        }

        const v18 = [v10];

        new Worker(f11, { arguments: v18, type: "function" });

    }

}

new C2();

new C2();