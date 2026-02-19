
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    return C0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f2(a3) {
FuzzerInjectionPoint(7);
    const v6 = new f1(Int8Array, a3, C0, a3, C0, ...arguments);
FuzzerInjectionPoint(8);
    v6.toString = f1;
FuzzerInjectionPoint(9);
    v6.toString();
FuzzerInjectionPoint(10);
    return arguments;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
f2(f2);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(15);
f2();