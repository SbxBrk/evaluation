
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v13 = {

        get f() {
FuzzerInjectionPoint(4);
            function f4(a5, a6) {
FuzzerInjectionPoint(5);
                function f7() {
FuzzerInjectionPoint(6);
                    const v8 = [0.5003669204848559,-2.2250738585072014e-308,703.1297373486093,Infinity];
FuzzerInjectionPoint(7);
                    v8.reverse();
FuzzerInjectionPoint(8);
                    return v8.toLocaleString(a5, this);
FuzzerInjectionPoint(9);
                }
FuzzerInjectionPoint(10);
                a5.toString = f7;
FuzzerInjectionPoint(11);
                return this;
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            f4(f4).decodeURI(f4);
FuzzerInjectionPoint(14);
            return a2;
FuzzerInjectionPoint(15);
        },

        ...a1,

    };
FuzzerInjectionPoint(18);
    return v13;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f0(f0());