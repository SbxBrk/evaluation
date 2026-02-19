
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(4);
        v3++;
FuzzerInjectionPoint(5);
        v3 & v3;
FuzzerInjectionPoint(6);
        const v6 = v2[v3];
FuzzerInjectionPoint(7);
        v6 * v6;
FuzzerInjectionPoint(8);
        const v8 = v6 != v6;
FuzzerInjectionPoint(9);
        v8 || v8;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const v12 = {

        set b(a11) {
FuzzerInjectionPoint(13);
            super[a11] = this;
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    return BigUint64Array;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(21);
f1();