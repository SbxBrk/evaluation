
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int16Array(3223);

const v3 = `

    function f4(a5, a6, a7) {

        for (let i10 = 0, i11 = 10; i11; this.console.profile(), i11--) {

        }

        return a7;

    }

    new Worker(f4, { type: "function" });

`;

eval(v3).getMessage(eval);