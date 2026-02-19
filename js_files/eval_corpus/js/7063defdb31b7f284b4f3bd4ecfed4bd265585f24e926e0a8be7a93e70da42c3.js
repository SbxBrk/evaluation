
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

}

function f4(a5, a6) {

    function f8() {

        for (let v9 = 0; v9 < 5; v9++) {

            constructor();

            [0.8055844466669667,-769.3646135192471,679.5056154917615,-2.2250738585072014e-308,1000000000.0,1000.0,1000000000000.0];

            536870888n + 536870888n;

            const v17 = new Float32Array();

            const v19 = new BigUint64Array();

            function f21() {

                function f22(a23) {

                }

                f22.toString();

                const v26 = f22 * 23588;

                v26 & v26;

                const v28 = v19.length;

                v28 - v28;

                v17.copyWithin(-50997, 3354, v28);

            }

            f21();

            const v32 = f21();

            v32 | v32;

            %OptimizeMaglevOnNextCall(f21);

            f21();

        }

        return f8;

    }

    f8();

    f8();

    %OptimizeMaglevOnNextCall(f8);

    f8();

    eval();

}

new Worker(f4, { type: "function" });

new Worker(f0, { type: "function" });