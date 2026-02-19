
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2;
FuzzerInjectionPoint(2);
try { v2 = BigUint64Array.findIndex(BigUint64Array, BigUint64Array, "get"); } catch (e) {}
FuzzerInjectionPoint(3);
class C3 {

}
FuzzerInjectionPoint(5);
function f4(a5) {
FuzzerInjectionPoint(6);
    for (let [i9, i10] = (() => {
FuzzerInjectionPoint(7);
            ("get").localeCompare(C3, v2, v2);
FuzzerInjectionPoint(8);
            return [0, 10];
FuzzerInjectionPoint(9);
        })();

        i10;

        i10--) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return v2;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f4();
FuzzerInjectionPoint(16);
f4();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(18);
f4();