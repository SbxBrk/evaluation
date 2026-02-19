
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Date(Date);
FuzzerInjectionPoint(2);
class C2 extends Date {

}
FuzzerInjectionPoint(4);
const v3 = new C2();
FuzzerInjectionPoint(5);
v3.caller = v1;
FuzzerInjectionPoint(6);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(7);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(8);
        v3.caller;
FuzzerInjectionPoint(9);
        return f8;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f8(C2, a5, f4);
FuzzerInjectionPoint(12);
    return f4;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v14 = f4(f4, v3, f4);
FuzzerInjectionPoint(15);
f4(v3, v14, v14);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(17);
f4();