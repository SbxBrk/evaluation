
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1;
FuzzerInjectionPoint(2);
try { v1 = ("yKpy").trim(); } catch (e) {}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    return v1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C3 extends f2 {

}
FuzzerInjectionPoint(8);
new C3();
FuzzerInjectionPoint(9);
new C3();
FuzzerInjectionPoint(10);
function f7() {
FuzzerInjectionPoint(11);
    function f8(a9) {
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(13);
        f2();
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return f8;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
Object.defineProperty(Date, "toString", { configurable: true, get: f7 });
FuzzerInjectionPoint(18);
new Date(Date);