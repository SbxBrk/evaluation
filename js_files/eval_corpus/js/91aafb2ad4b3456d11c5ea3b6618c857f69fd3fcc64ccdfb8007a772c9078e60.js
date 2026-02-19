
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
    v2[5] = v2;
FuzzerInjectionPoint(6);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(7);
        const v4 = v2[v3];
FuzzerInjectionPoint(8);
        v4 + v4;
FuzzerInjectionPoint(9);
        v4 >> v4;
FuzzerInjectionPoint(10);
        const v7 = new C0();
FuzzerInjectionPoint(11);
        const v15 = {

            p(a9, a10) {
FuzzerInjectionPoint(13);
                return v3;
FuzzerInjectionPoint(14);
            },

            [v7](a12, a13, a14) {
FuzzerInjectionPoint(16);
            },

        };
FuzzerInjectionPoint(18);
        const v16 = v4 >>> v4;
FuzzerInjectionPoint(19);
        v16 || v16;
FuzzerInjectionPoint(20);
        v4 || v4;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    return v2;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f1();
FuzzerInjectionPoint(25);
f1();
FuzzerInjectionPoint(26);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(27);
f1();