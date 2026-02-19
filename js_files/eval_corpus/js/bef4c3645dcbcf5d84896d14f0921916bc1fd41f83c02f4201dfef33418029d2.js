
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3) {
FuzzerInjectionPoint(3);
        function f4() {
FuzzerInjectionPoint(4);
            const v7 = 9007199254740991 / -8.959696577199594;
FuzzerInjectionPoint(5);
            const v9 = new Int8Array(this);
FuzzerInjectionPoint(6);
            v9[v7] >>= Math;
FuzzerInjectionPoint(7);
            return Math;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        this.valueOf = f4;
FuzzerInjectionPoint(10);
        this / a3;
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
new C1();