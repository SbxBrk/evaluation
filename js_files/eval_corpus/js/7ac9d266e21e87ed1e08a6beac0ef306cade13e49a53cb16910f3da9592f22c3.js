
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 2091560670;

class C3 {

}

const v4 = `

    function f6(a7) {

        function f8(a9) {

            v0 %= 3;

            return f6;

        }

        f8 << C3;

        return v4;

    }

    new Worker(f6, { type: "function" });

`;

eval(v4);