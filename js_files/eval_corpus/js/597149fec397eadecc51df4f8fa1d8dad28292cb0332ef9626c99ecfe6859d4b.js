
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    function f2(a3) {
FuzzerInjectionPoint(5);
        return a3;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return f2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f4(a5, a6) {
FuzzerInjectionPoint(10);
    a6.toString = f1;
FuzzerInjectionPoint(11);
    const v7 = [-137649.63146436738,2.2250738585072014e-308,7.526579457760253,4.0,-401637.7778404321];
FuzzerInjectionPoint(12);
    Object.defineProperty(v7, "source", { enumerable: true, value: a6 });
FuzzerInjectionPoint(13);
    /qa||bc/mudsgiy.toString.apply(v7);
FuzzerInjectionPoint(14);
    return v7;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
try { f4(C0, C0); } catch (e) {}