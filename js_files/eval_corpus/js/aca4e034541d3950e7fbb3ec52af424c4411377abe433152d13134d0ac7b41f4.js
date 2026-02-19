
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `

    /a(?:b)xa\ud808\udf45*/musy;

    function f2(a3) {

        return a3;

    }

    const v4 = f2.toLocaleString();

    /P\u0060*/usgiy.constructor.escape(v4);

`;

eval(v0);