
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f5(a6) {
FuzzerInjectionPoint(2);
    const v17 = {

        set h(a9) {
FuzzerInjectionPoint(4);
            try {
FuzzerInjectionPoint(5);
            } catch(e10) {
FuzzerInjectionPoint(6);
                function f14() {
FuzzerInjectionPoint(7);
                    return e10;
FuzzerInjectionPoint(8);
                }
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    const v20 = [-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2];
FuzzerInjectionPoint(13);
    function f21(a22) {
FuzzerInjectionPoint(14);
        return "message" in "d";
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    v20.constructor = f21;
FuzzerInjectionPoint(17);
    const v24 = v20.constructor;
FuzzerInjectionPoint(18);
    try { v24(); } catch (e) {}
FuzzerInjectionPoint(19);
    return 59217;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f5();
FuzzerInjectionPoint(22);
f5();