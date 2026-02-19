
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-14,7,268435440,1073741824,16,9007199254740990];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    function f5() {
FuzzerInjectionPoint(4);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(5);
            const v7 = v6 - v6;
FuzzerInjectionPoint(6);
            const v8 = v7 << v7;
FuzzerInjectionPoint(7);
            const v9 = v6 != v8;
FuzzerInjectionPoint(8);
            const v10 = {

                __proto__: v0,

                0: v0,

                536870889: a2,

                a: v8,

                2147483648: v7,

            };
FuzzerInjectionPoint(15);
            v9 || v9;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        return f5;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    f5();
FuzzerInjectionPoint(20);
    f5();
FuzzerInjectionPoint(21);
    f5();
FuzzerInjectionPoint(22);
    f5();
FuzzerInjectionPoint(23);
    f5();
FuzzerInjectionPoint(24);
    f5();
FuzzerInjectionPoint(25);
    return f1;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f1();
FuzzerInjectionPoint(28);
f1(f1, v0, f1);
FuzzerInjectionPoint(29);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(30);
f1(f1, v0, v0);