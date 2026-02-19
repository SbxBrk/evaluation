
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.7761226653999426,-6.016091497926171,1e-15,-0.0,-893630.2801343339,3.0,-1.4171089390991015e+308];
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    function f3() {
FuzzerInjectionPoint(4);
        function f5() {
FuzzerInjectionPoint(5);
            return v0;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        Object.defineProperty(constructor, "toString", { value: f5 });
FuzzerInjectionPoint(8);
        const v6 = constructor(f1, f5);
FuzzerInjectionPoint(9);
        v6.print(v6, f3, constructor);
FuzzerInjectionPoint(10);
        return v0;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f3();
FuzzerInjectionPoint(13);
    return v0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
Object.defineProperty(v0, "toString", { value: f1 });
FuzzerInjectionPoint(16);
try { v0.toString(); } catch (e) {}
FuzzerInjectionPoint(17);