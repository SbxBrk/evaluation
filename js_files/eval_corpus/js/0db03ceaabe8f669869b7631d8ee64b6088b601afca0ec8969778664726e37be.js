
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2) {
FuzzerInjectionPoint(4);
    new Int8Array();
FuzzerInjectionPoint(5);
    function f5() {
FuzzerInjectionPoint(6);
        return C0;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v6 = f5.call;
FuzzerInjectionPoint(9);
    try { v6(); } catch (e) {}
FuzzerInjectionPoint(10);
    arguments.b = arguments;
FuzzerInjectionPoint(11);
    function f9(a10, a11, a12, a13) {
FuzzerInjectionPoint(12);
        class C14 {

        }
FuzzerInjectionPoint(14);
        function F15(a17, a18, a19) {
FuzzerInjectionPoint(15);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(16);
            this.propertyIsEnumerable(C14);
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        new F15(f1, a10, C14);
FuzzerInjectionPoint(19);
        return arguments;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    return f9(f9, f9, a2, f9);
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f1(f1);
FuzzerInjectionPoint(24);
f1(C0);
FuzzerInjectionPoint(25);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(26);
f1(C0);