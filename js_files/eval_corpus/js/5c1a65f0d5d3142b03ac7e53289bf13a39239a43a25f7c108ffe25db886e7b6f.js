
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C1 extends f0 {

}
FuzzerInjectionPoint(6);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(7);
    let v6 = 10;
FuzzerInjectionPoint(8);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(9);
        v6 > C1;
FuzzerInjectionPoint(10);
        v6--;
FuzzerInjectionPoint(11);
        class C9 {

        }
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return a3;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v10 = f2();
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(19);
f2(v10, f0, f0);