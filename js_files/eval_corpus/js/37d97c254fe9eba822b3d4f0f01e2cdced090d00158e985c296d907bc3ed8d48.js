
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = `

    function f2(a3, a4, a5) {

        new Int8Array(178088607);

        [10,-9007199254740991,-16,4,-1073741824,42213];

        function F9(a11, a12) {

            if (!new.target) { throw 'must be called with new'; }

        }

        class C14 {

        }

        function f15(a16, a17) {

            a16.propertyIsEnumerable();

            a17[16] = a17;

        }

        f15(C14, C14);

        class C20 {

            constructor(a22, a23) {

                const t16 = this.e;

                t16(a23, f15);

                %OptimizeFunctionOnNextCall(f15);

            }

            e = f15;

        }

        new C20(C14, C14);

        new C20();

    }

    new Worker(f2, { type: "function" });

`;

eval(v1).getMessage();