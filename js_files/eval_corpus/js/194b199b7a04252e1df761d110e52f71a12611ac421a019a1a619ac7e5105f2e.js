
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    o(a3) {
FuzzerInjectionPoint(3);
        const t2 = "name";
FuzzerInjectionPoint(4);
        t2[this] **= a3;
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v4 = new C1();
FuzzerInjectionPoint(8);
function f5() {
FuzzerInjectionPoint(9);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(10);
        const t9 = d8.test.FastCAPI;
FuzzerInjectionPoint(11);
        const v15 = new t9();
FuzzerInjectionPoint(12);
        v15.sum_uint64_as_number(129, 2.2250738585072014e-308);
FuzzerInjectionPoint(13);
        return f6;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(16);
    f6(f5, C1, f6);
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
v4.toString = f5;
FuzzerInjectionPoint(19);
try { v4.o(C1, "name", C1, f5, v4); } catch (e) {}