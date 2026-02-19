
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-865879.4747004735];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(5);
        v3 << v3;
FuzzerInjectionPoint(6);
        const v5 = v2[v3];
FuzzerInjectionPoint(7);
        v5 >>> v5;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v9 = {

        ...v0,

        set b(a8) {
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    v9[0] = v9;
FuzzerInjectionPoint(15);
    return v9;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(20);
f1();