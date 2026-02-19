
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = `

    function f2(a3, a4, a5) {

        new Int8Array(178088607);

        class C8 {

        }

        function f9(a10, a11) {

            a10.propertyIsEnumerable();

            const v14 = ("63515").blink();

            function f15(a16, a17) {

                return v14;

            }

            return f2;

        }

        f9(C8);

        class C19 {

            constructor(a21, a22) {

                const t16 = this.e;

                t16(a22);

                %OptimizeFunctionOnNextCall(f9);

            }

            e = f9;

        }

        new C19(C8, C8);

        const v26 = new C19();

        return v26;

    }

    new Worker(f2, { type: "function" });

`;

eval(v1).getMessage();