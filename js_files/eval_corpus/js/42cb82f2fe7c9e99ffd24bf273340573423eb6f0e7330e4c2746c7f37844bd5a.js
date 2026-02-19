
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    #g;

}
FuzzerInjectionPoint(4);
class C1 extends C0 {

}
FuzzerInjectionPoint(6);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(7);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(8);
        new C1();
FuzzerInjectionPoint(9);
        v6++;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return a5;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
f2(f2, C0, C1);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(16);
f2();