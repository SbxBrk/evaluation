
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v12 = {

        get f() {
FuzzerInjectionPoint(4);
            function f4(a5, a6) {
FuzzerInjectionPoint(5);
                function f7() {
FuzzerInjectionPoint(6);
                    return ([0.5003669204848559,-2.2250738585072014e-308,703.1297373486093,Infinity]).toLocaleString();
FuzzerInjectionPoint(7);
                }
FuzzerInjectionPoint(8);
                a5.toString = f7;
FuzzerInjectionPoint(9);
                return this;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            f4(f4).decodeURI(f4);
FuzzerInjectionPoint(12);
            return this;
FuzzerInjectionPoint(13);
        },

        ...a1,

    };
FuzzerInjectionPoint(16);
    return v12;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f0(f0(f0, f0));