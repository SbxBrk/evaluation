
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `

    function f1(a2, a3, a4) {

        /h\ud808\udf45*/mdy;

        const v6 = /SnLa.Aa(?!bbb|bb)c*/dvgiy;

        function f7() {

            return a3;

        }

        const v8 = /W/dsgi;

        const v9 = v6.flags;

        const v10 = { __proto__: v8 };

        const t10 = v10.constructor;

        t10(f7, v9);

        return v10;

    }

    new Worker(f1, { type: "function" });

`;

eval(v0).getMessage();