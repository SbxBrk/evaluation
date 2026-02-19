
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `

    function f1() {

        const v2 = f1.toLocaleString();

        const v3 = /((?<a>.)\k<a>Vv?)/ug;

        const v4 = v3.constructor;

        v4.$2 = v4;

        const v5 = /xyz{1,}^xxx$/vsgiy;

        function f6() {

            return v2;

        }

        Object.defineProperty(v5, "toString", { enumerable: true, value: f6 });

        /a(?:b)xa\ud808\udf45*/musy;

        return v2.replace(v3, v5);

    }

    f1();

`;

eval(v0);