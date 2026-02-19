
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2, a3) {
FuzzerInjectionPoint(3);
        function f4(a5) {
FuzzerInjectionPoint(4);
            ([Float64Array])["indexOf"](4, "indexOf");
FuzzerInjectionPoint(5);
            return a2;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        f4();
FuzzerInjectionPoint(8);
        f4(f4);
FuzzerInjectionPoint(9);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(10);
        f4(this);
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
const v14 = new C0();
FuzzerInjectionPoint(14);
new C0(v14, v14);