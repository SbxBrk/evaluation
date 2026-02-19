
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    4 = 509.56850211035817;

}
FuzzerInjectionPoint(4);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(5);
    const v8 = ("-8").charAt(16);
FuzzerInjectionPoint(6);
    function f9() {
FuzzerInjectionPoint(7);
        return v8;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v10 = new C1();
FuzzerInjectionPoint(10);
    C1[v8] &= 16;
FuzzerInjectionPoint(11);
    return v10;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f4(509.56850211035817, C1, 16);
FuzzerInjectionPoint(14);
f4();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(16);
f4();