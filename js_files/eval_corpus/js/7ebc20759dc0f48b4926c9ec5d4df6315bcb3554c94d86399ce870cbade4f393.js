
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2) {

        function f3(a4, a5) {

            const v7 = /0L\w|\d?/mugiy;

            const v8 = /[jfoo(?<!bar)baz]/udsy;

            ("ZzKe").slice(v7, Uint8ClampedArray).split(v8);

            return a5;

        }

        new Worker(f3, { type: "function" });

    }

}

const v16 = new C0();

new C0(v16);