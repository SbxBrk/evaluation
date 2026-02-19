
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    function f2(a3, a4, a5) {

        const v7 = d8.test;

        const v8 = v7.FastCAPI;

        const v9 = new v8();

        const v13 = new Uint32Array(d8, 1024, 29);

        function f15(a16, a17, a18) {

            let v19;

            try { v19 = Uint8Array(a4, a16, a5); } catch (e) {}

            const t9 = "257";

            delete t9[v19];

            686780580 | v13;

            1024 | v13;

            const v24 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];

            v24.g = v8;

            v24.g = a18;

            function f25(a26, a27, a28) {

                a26.g = d8;

                a26.g = a16;

                a26.g = a26;

                new Int32Array(v7);

                function f31(a32, a33, a34) {

                    const v35 = {};

                    return Int32Array;

                }

                f31(f2, f1, v9);

                const v37 = {};

            }

            f25(f25);

            f25(v24);

            return a5;

        }

        f15();

        f15();

        let v42;

        try { v42 = v9.pass_pointer(29); } catch (e) {}

        return v42;

    }

    %OptimizeFunctionOnNextCall(f2);

    f2(f2, f1, f1);

    return f2;

}

f1();

f1();