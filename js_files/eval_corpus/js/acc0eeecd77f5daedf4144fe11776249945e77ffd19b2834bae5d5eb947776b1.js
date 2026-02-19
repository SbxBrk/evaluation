
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        const v3 = v1[v2];
FuzzerInjectionPoint(5);
        const v4 = v3 >>> v3;
FuzzerInjectionPoint(6);
        const v5 = [v2];
FuzzerInjectionPoint(7);
        const v8 = {

            valueOf(a7) {
FuzzerInjectionPoint(9);
                %VerifyType(v5);
FuzzerInjectionPoint(10);
                return f0;
FuzzerInjectionPoint(11);
            },

        };
FuzzerInjectionPoint(13);
        v4 == v4;
FuzzerInjectionPoint(14);
        v3 || v3;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    for (let i13 = 15, i14 = 10;

        (() => {
FuzzerInjectionPoint(18);
            const v15 = i14 % i14;
FuzzerInjectionPoint(19);
            i13 !== i13;
FuzzerInjectionPoint(20);
            return v15;
FuzzerInjectionPoint(21);
        })();

        ) {
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    return 15;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f0();
FuzzerInjectionPoint(27);
f0();
FuzzerInjectionPoint(28);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(29);
f0();