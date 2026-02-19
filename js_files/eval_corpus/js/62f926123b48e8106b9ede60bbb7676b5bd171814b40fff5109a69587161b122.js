
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    const v4 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(5);
    const v5 = {};
FuzzerInjectionPoint(6);
    function f6(a7) {
FuzzerInjectionPoint(7);
        f1(f1);
FuzzerInjectionPoint(8);
        return f1;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    v5.get = f6;
FuzzerInjectionPoint(11);
    const v10 = new Proxy(v4, v5);
FuzzerInjectionPoint(12);
    v10[4] = v10;
FuzzerInjectionPoint(13);
    v10[3];
FuzzerInjectionPoint(14);
    return f6;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
C0.valueOf = f1;
FuzzerInjectionPoint(17);
try { C0.valueOf(); } catch (e) {}