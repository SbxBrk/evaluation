
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `

    function f1() {

        const v2 = f1.toLocaleString();

        const v3 = /((?<a>.)\k<a>Vv?)/ug;

        const v4 = /a(?:b)xa\ud808\udf45*/musy;

        const v5 = v2.replace(v3);

        try { v5.match(v5); } catch (e) {}

        return v4;

    }

    f1();

`;

eval(v0);