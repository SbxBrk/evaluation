
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [5.0,2.0,-1.4568169604475578e+308,-Infinity,-233744.01867552462];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    class C5 {

    }
FuzzerInjectionPoint(5);
    function f6() {
FuzzerInjectionPoint(6);
        return a2;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    Object.defineProperty(C5, "length", { get: f6 });
FuzzerInjectionPoint(9);
    return C5.bind(v0, f1, f1);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
v0.find(f1);