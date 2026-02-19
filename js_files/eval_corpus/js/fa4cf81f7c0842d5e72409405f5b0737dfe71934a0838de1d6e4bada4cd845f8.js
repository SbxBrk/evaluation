
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-865879.4747004735];
FuzzerInjectionPoint(2);
new Uint32Array();
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    const v4 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
    const v5 = v4.at();
FuzzerInjectionPoint(6);
    v5 >= v5;
FuzzerInjectionPoint(7);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(8);
        v7 - v7;
FuzzerInjectionPoint(9);
        v4[v7];
FuzzerInjectionPoint(10);
        [];
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const v13 = {

        ...v0,

        set b(a12) {
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    v13[0] = v13;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f3();
FuzzerInjectionPoint(20);
f3();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(22);
f3();