
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static {
FuzzerInjectionPoint(3);
        function f2(a3) {
FuzzerInjectionPoint(4);
            function f4(a5, a6, a7) {
FuzzerInjectionPoint(5);
                try { Uint8ClampedArray.apply(Uint8ClampedArray, arguments); } catch (e) {}
FuzzerInjectionPoint(6);
                return Uint8ClampedArray;
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            f4();
FuzzerInjectionPoint(9);
            return a3;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        f2();
FuzzerInjectionPoint(12);
        f2();
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
        f2();
FuzzerInjectionPoint(15);
    }

}