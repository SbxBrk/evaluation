
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v2 = [1024,-22784,256,1033121827,8,-4294967297,9278];
FuzzerInjectionPoint(4);
let v5 = 0.9926807076250675;
FuzzerInjectionPoint(5);
const v6 = 20074 | v2;
FuzzerInjectionPoint(6);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(7);
    const v22 = {

        m(a13, a14) {
FuzzerInjectionPoint(9);
            v5 /= a13;
FuzzerInjectionPoint(10);
            function F15(a17, a18, a19) {
FuzzerInjectionPoint(11);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
                a18.toLocaleString(a18);
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            const v21 = new F15(a14, a14);
FuzzerInjectionPoint(15);
            return v21;
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    v22.m(v6, v5);
FuzzerInjectionPoint(19);
    return v22.m(a11, a11);
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f8(C1, -256, -256);
FuzzerInjectionPoint(22);
f8(-1.7607317254701084e+307, true, -1.7607317254701084e+307);
FuzzerInjectionPoint(23);
f8(-1.7607317254701084e+307, true, 20074);