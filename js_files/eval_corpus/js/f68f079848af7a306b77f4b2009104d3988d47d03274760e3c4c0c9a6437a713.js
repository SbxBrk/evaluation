
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
        const v6 = [536870888,256,-1970608692,-46367,64,268435441];
FuzzerInjectionPoint(4);
        const v7 = [-2147483649,-576222634,16870,-16,128,-9223372036854775808,-9007199254740992];
FuzzerInjectionPoint(5);
        const v8 = [257,0,16,-12,-1545663704,60054,-1073741824,-350588351];
FuzzerInjectionPoint(6);
        function f9(a10, a11) {
FuzzerInjectionPoint(7);
            const v14 = {

                set g(a13) {
FuzzerInjectionPoint(9);
                },

            };
FuzzerInjectionPoint(11);
            return Float64Array;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        f9(v8);
FuzzerInjectionPoint(14);
        f9(f9(v8, v6), v7);
FuzzerInjectionPoint(15);
        return arguments;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f2(Float64Array);
FuzzerInjectionPoint(18);
    return Float64Array;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f1();
FuzzerInjectionPoint(21);
f1();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(23);
f1();