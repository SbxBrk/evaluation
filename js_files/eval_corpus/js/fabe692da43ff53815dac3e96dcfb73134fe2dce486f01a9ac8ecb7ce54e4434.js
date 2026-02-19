
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        const v3 = v2++;
FuzzerInjectionPoint(5);
        const v4 = [-12,-1024,9223372036854775807,-536870912,356952485,128,304013315,-3];
FuzzerInjectionPoint(6);
        const v8 = {

            set e(a6) {
FuzzerInjectionPoint(8);
                v4 | v3;
FuzzerInjectionPoint(9);
            },

            __proto__: v1,

        };
FuzzerInjectionPoint(12);
        v1[v2];
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return f0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();