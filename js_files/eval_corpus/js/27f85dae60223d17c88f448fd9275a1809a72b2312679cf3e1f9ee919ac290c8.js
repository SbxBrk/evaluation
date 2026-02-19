
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    const v4 = [1435715923,1435715923,1435715923,1435715923];
FuzzerInjectionPoint(5);
    v4[5] = 1435715923;
FuzzerInjectionPoint(6);
    function f5() {
FuzzerInjectionPoint(7);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(8);
            const v8 = undefined != v4[v6];
FuzzerInjectionPoint(9);
            v8 || v8;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        return f1;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f5();
FuzzerInjectionPoint(14);
    f5();
FuzzerInjectionPoint(15);
    %OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(16);
    f5();
FuzzerInjectionPoint(17);
    return C0;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
Reflect.toString = f1;
FuzzerInjectionPoint(20);
try { Reflect.defineProperty(C0, Reflect); } catch (e) {}