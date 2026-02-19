
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    return f1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(7);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(8);
        Reflect.construct(f1, [f1,f1,f1,f1], C0, v6);
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return a4;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v10 = f2();
FuzzerInjectionPoint(13);
f2(v10, v10, f2);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(15);
f2();