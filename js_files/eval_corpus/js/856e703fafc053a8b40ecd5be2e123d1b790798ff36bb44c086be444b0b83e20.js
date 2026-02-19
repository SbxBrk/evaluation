
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v9 = {

        get f() {
FuzzerInjectionPoint(4);
            function f4(a5, a6) {
FuzzerInjectionPoint(5);
                %PrepareFunctionForOptimization(f0);
FuzzerInjectionPoint(6);
                return this;
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            const v7 = f4(f4, f4);
FuzzerInjectionPoint(9);
            try { v7.decodeURI(f4); } catch (e) {}
FuzzerInjectionPoint(10);
            return v7;
FuzzerInjectionPoint(11);
        },

        ...a1,

    };
FuzzerInjectionPoint(14);
    return v9;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0(f0());