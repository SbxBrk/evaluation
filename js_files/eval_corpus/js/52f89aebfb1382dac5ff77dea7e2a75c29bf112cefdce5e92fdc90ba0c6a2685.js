
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 extends Date {

    constructor(a5) {

        super("p");

        function f6(a7, a8, a9) {

            `-2147483649${"m"}-38758${Date}JX1`;

            return this;

        }

        const v13 = [a5,Worker,a5];

        new Worker(f6, { arguments: v13, type: "function" });

    }

}

const v16 = new C3("p");

new C3(v16);