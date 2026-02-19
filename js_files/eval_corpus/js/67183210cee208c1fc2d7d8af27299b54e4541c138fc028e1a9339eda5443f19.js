
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f11() {
FuzzerInjectionPoint(2);
    const v13 = [];
FuzzerInjectionPoint(3);
    function f14() {
FuzzerInjectionPoint(4);
        const v20 = {

            ...v13,

            valueOf() {
FuzzerInjectionPoint(7);
                const t0 = "dNd";
FuzzerInjectionPoint(8);
                t0[2699094064] -= v13;
FuzzerInjectionPoint(9);
                return "268435439";
FuzzerInjectionPoint(10);
            },

        };
FuzzerInjectionPoint(12);
        return v20;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v21 = f14();
FuzzerInjectionPoint(15);
    class C22 {

        static #c;

    }
FuzzerInjectionPoint(18);
    const v23 = [-Infinity,-1.0];
FuzzerInjectionPoint(19);
    for (let v24 = 0; v24 < 100; v24++) {
FuzzerInjectionPoint(20);
        f14();
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    v21 > v23;
FuzzerInjectionPoint(23);
    for (let v28 = 0; v28 < 32; v28++) {
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    return Set;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f11();
FuzzerInjectionPoint(28);
f11();