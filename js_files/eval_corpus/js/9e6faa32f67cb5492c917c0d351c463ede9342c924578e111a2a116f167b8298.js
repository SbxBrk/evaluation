
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigInt64Array();
FuzzerInjectionPoint(2);
class C2 {

}
FuzzerInjectionPoint(4);
class C3 {

}
FuzzerInjectionPoint(6);
class C4 {

}
FuzzerInjectionPoint(8);
class C5 extends C4 {

    constructor(a7, a8, a9, a10) {
FuzzerInjectionPoint(10);
        super();
FuzzerInjectionPoint(11);
        function f11() {
FuzzerInjectionPoint(12);
            for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(13);
                ({"buffer":C2,"length":C3,} = v1);
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            return v1;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        f11();
FuzzerInjectionPoint(18);
        f11();
FuzzerInjectionPoint(19);
        %OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(20);
        f11();
FuzzerInjectionPoint(21);
    }

}
FuzzerInjectionPoint(23);
new C5(C2, C4, C2, v1);