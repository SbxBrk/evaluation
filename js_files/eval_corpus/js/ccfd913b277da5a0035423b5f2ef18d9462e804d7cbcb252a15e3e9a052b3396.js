
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = [197860115,57842,-14459,-16,1401784937,9223372036854775807,4,32684];
FuzzerInjectionPoint(3);
    const v4 = [4.0,2.4416926229794817e+307,-161.43487268538092,-1000000.0,-5.8832460418098265,Infinity,-1000000000.0,-1.785415885092376e+308];
FuzzerInjectionPoint(4);
    const v5 = [-0.0];
FuzzerInjectionPoint(5);
    function F6(a8, a9, a10, a11) {
FuzzerInjectionPoint(6);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
        a11[7] = a11;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    class C12 {

        constructor(a14, a15) {
FuzzerInjectionPoint(11);
            v5[Symbol.hasInstance] = v4;
FuzzerInjectionPoint(12);
        }

        e = F6;

    }
FuzzerInjectionPoint(15);
    const v18 = new C12(F6, f0);
FuzzerInjectionPoint(16);
    const t15 = v18.e;
FuzzerInjectionPoint(17);
    new t15(v3, v5, v5, v5);
FuzzerInjectionPoint(18);
    return f0;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f0(f0, f0);
FuzzerInjectionPoint(21);
f0();