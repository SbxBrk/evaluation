
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    const v3 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
    try { v3.reduce(); } catch (e) {}
FuzzerInjectionPoint(6);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(7);
        const v6 = v3[v5];
FuzzerInjectionPoint(8);
        const v7 = v6 >>> v6;
FuzzerInjectionPoint(9);
        const v11 = {

            valueOf(a9) {
FuzzerInjectionPoint(11);
                super[v3] = a9;
FuzzerInjectionPoint(12);
                const v10 = { value: v7 };
FuzzerInjectionPoint(13);
            },

        };
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    const t15 = [536870912,4];
FuzzerInjectionPoint(17);
    t15[f0] <<= 9;
FuzzerInjectionPoint(18);
    return v3;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v13 = f2();
FuzzerInjectionPoint(21);
v13[5] = v13;
FuzzerInjectionPoint(22);
f2();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(24);
f2();