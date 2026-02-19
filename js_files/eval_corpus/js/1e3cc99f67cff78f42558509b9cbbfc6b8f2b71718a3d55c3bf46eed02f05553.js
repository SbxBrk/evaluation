
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [];
FuzzerInjectionPoint(2);
class C1 {

}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f3(a4, a5) {
FuzzerInjectionPoint(7);
    const v7 = constructor();
FuzzerInjectionPoint(8);
    v7.DisposableStack;
FuzzerInjectionPoint(9);
    const v10 = v7.TypeError.AsyncDisposableStack;
FuzzerInjectionPoint(10);
    try { v10.use(); } catch (e) {}
FuzzerInjectionPoint(11);
    for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(12);
        const v14 = "p" + v12;
FuzzerInjectionPoint(13);
        v14[1];
FuzzerInjectionPoint(14);
        v0 %= v0;
FuzzerInjectionPoint(15);
        C1 / v10;
FuzzerInjectionPoint(16);
        const v17 = v14[1];
FuzzerInjectionPoint(17);
        v17[0] = v17;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f3();
FuzzerInjectionPoint(21);
f3();
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(23);
f3();